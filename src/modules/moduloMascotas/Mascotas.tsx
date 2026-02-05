import { motion } from "framer-motion";
import { memo, useMemo, useState, useEffect, useCallback } from "react";
import type { Mascota, HistorialClinico, Vacuna } from "./types/mascota";
import Header from "../../layouts/dashBoardLayout/Header/Header";
import Cards from "../../layouts/dashBoardLayout/cards/Cards";
import PieChartBoard from "../../layouts/dashBoardLayout/charts/PieChartBoard";
import BarChartLayout from "../../layouts/dashBoardLayout/charts/BarChartLayout";
import BtnAgregar from "../../global/components/BTN/BtnAgregar";
import { CirclePlus, Eye, ClipboardList } from "lucide-react";
import TablaMascotas from "./components/TablaMascotas";
import ModalRegistrarMascota from "./components/ModalRegistrarMascota";
import ModalHistorialClinico from "./components/ModalHistorialClinico";
import ModalVacunas from "./components/ModalVacunas";
import ModalEditarMascota from "./components/ModalEditarMascota";
import ModalConfirmarEstado from "./components/ModalConfirmarEstado";
import ModalDetalleHistorial from "./components/ModalDetalleHistorial";
import ModalDetalleVacuna from "./components/ModalDetalleVacuna";
import { useHistorialClinico } from "./hooks/useHistorialClinico";
import { useEstadisticasHistorial } from "./hooks/useEstadisticasHistorial";
import ModalEditarHistorial from "./components/ModalEditarHistorial";
import ModalConfirmarEliminarHistorial from "./components/ModalConfirmarEliminarHistorial";
import { getTipoConfig } from "./utils/historialTipoHelper";

import {
  metricasMascotas,
  mascotasMock,
  vacunasMock,
} from "./utils/mockData";

const CHART_COLORS = ["#3B82F6", "#8B5CF6", "#10B981"];

const InfoCard = memo(
  ({
    title,
    modalName,
    icon,
    children,
  }: {
    title: string;
    modalName: string;
    icon: React.ReactNode;
    children: React.ReactNode;
  }) => (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-[#263238]">{title}</h2>
        <BtnAgregar icon={icon} title={title} modalName={modalName} />
      </div>
      {children}
    </div>
  )
);
InfoCard.displayName = "InfoCard";

const Mascotas = memo(() => {
  const iconoAgregar = useMemo(() => <CirclePlus />, []);
  const [seleccionada, setSeleccionada] = useState<Mascota | null>(null);
  const [accionEstado, setAccionEstado] = useState<"Activar" | "Inactivar" | null>(null);
  const [historialSeleccionado, setHistorialSeleccionado] = useState<HistorialClinico | null>(null);
  const [vacunaSeleccionada, setVacunaSeleccionada] = useState<Vacuna | null>(null);
  const [historialParaEditar, setHistorialParaEditar] = useState<HistorialClinico | null>(null);
  const [historialParaEliminar, setHistorialParaEliminar] = useState<HistorialClinico | null>(null);
  const [filtroTipo, setFiltroTipo] = useState<'Todos' | 'Consulta' | 'Tratamiento' | 'Vacuna'>('Todos');

  // Hook para obtener historiales reales
  const { obtenerTodos, obtenerPorMascota, eliminar, loading: loadingHistorial } = useHistorialClinico();
  const [historiales, setHistoriales] = useState<HistorialClinico[]>([]);

  // Rol hardcodeado (en el futuro vendrá del contexto de autenticación)
  const rolUsuario: "Veterinario" | "Recepcionista" = "Veterinario";

  // Historiales filtrados - Memoizado para evitar re-renders
  const historialesFiltrados = useMemo(() => {
    return historiales.filter(h => 
      filtroTipo === 'Todos' ? true : h.tipo === filtroTipo
    );
  }, [historiales, filtroTipo]);

  // Hook para estadísticas - Memoizado
  const { distribucionEspecies, consultasPorMes } = useEstadisticasHistorial(historiales);

  // Cargar historiales de la mascota de prueba
  const cargarHistoriales = useCallback(async () => {
    try {
      const data = await obtenerTodos();
      setHistoriales(data);
    } catch (error) {
      console.error('Error al cargar historiales:', error);
      setHistoriales([]);
    }
  }, [obtenerTodos]);

  useEffect(() => {
    cargarHistoriales();
  }, [cargarHistoriales]);

  const recargarHistoriales = useCallback(async () => {
    try {
      const data = await obtenerTodos();
      setHistoriales(data);
      
      // Actualizar historialSeleccionado si existe, usando el ID actual
      setHistorialSeleccionado(prev => {
        if (!prev) return null;
        const historialActualizado = data.find(h => h.id === prev.id);
        return historialActualizado || prev;
      });
    } catch (error) {
      console.error('Error al recargar historiales:', error);
    }
  }, [obtenerTodos]);

  const abrirModal = useCallback((id: string) => {
    const el = document.getElementById(id) as HTMLInputElement | null;
    if (el) el.checked = true;
  }, []);

  const handleEditar = useCallback((m: Mascota) => {
    setSeleccionada(m);
    abrirModal("modal-editar-mascota");
  }, [abrirModal]);

  const handleEstado = useCallback((m: Mascota) => {
    setSeleccionada(m);
    setAccionEstado(m.estado === "Activa" ? "Inactivar" : "Activar");
    abrirModal("modal-confirmar-estado");
  }, [abrirModal]);

  const handleVerHistorial = useCallback((h: HistorialClinico) => {
    setHistorialSeleccionado(h);
    abrirModal("modal-detalle-historial");
  }, [abrirModal]);

  const handleVerVacuna = useCallback((v: Vacuna) => {
    setVacunaSeleccionada(v);
    abrirModal("modal-detalle-vacuna");
  }, [abrirModal]);

  const handleEditarHistorial = useCallback((h: HistorialClinico) => {
    setHistorialParaEditar(h);
    abrirModal("modal-editar-historial");
  }, [abrirModal]);

  const handleEliminarHistorial = useCallback((h: HistorialClinico) => {
    setHistorialParaEliminar(h);
    abrirModal("modal-confirmar-eliminar-historial");
  }, [abrirModal]);

  const confirmarEliminarHistorial = useCallback(async () => {
    if (!historialParaEliminar) return;
    
    const exito = await eliminar(historialParaEliminar.id);
    
    if (exito) {
      alert('Historial eliminado exitosamente');
      const checkbox = document.getElementById("modal-confirmar-eliminar-historial") as HTMLInputElement;
      if (checkbox) checkbox.checked = false;
      setHistorialParaEliminar(null);
      await recargarHistoriales();
    } else {
      alert('Error al eliminar el historial');
    }
  }, [historialParaEliminar, eliminar, recargarHistoriales]);

  return (
    <div className="flex-1 overflow-auto relative z-10">
      <Header title="Mascotas" />
      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8">
        <h1 className="font-bold tracking-tight text-[#263238] sm:text-3xl mb-6">
          Gestión de Mascotas
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            {metricasMascotas.map((item) => (
              <Cards
                key={item.titulo}
                nombre={item.titulo}
                icon={item.icono}
                color={item.color}
                valor={item.valor}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Gráfico de Distribución por Tipo de Consulta */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4 text-[#263238]">
                Distribución por Tipo de Consulta
              </h2>
              {loadingHistorial ? (
                <div className="flex justify-center items-center h-64">
                  <span className="loading loading-spinner loading-lg"></span>
                </div>
              ) : distribucionEspecies.length === 0 ? (
                <div className="flex flex-col justify-center items-center h-64 text-gray-400">
                  <ClipboardList size={48} className="mb-2" />
                  <p>Sin datos para mostrar</p>
                </div>
              ) : (
                <div style={{ width: '100%', height: '300px' }}>
                  <PieChartBoard
                    orderStatusData={distribucionEspecies}
                    COLORS={CHART_COLORS}
                  />
                </div>
              )}
            </div>

            {/* Gráfico de Consultas por Mes */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4 text-[#263238]">
                Consultas (Últimos 6 meses)
              </h2>
              {loadingHistorial ? (
                <div className="flex justify-center items-center h-64">
                  <span className="loading loading-spinner loading-lg"></span>
                </div>
              ) : consultasPorMes.length === 0 || consultasPorMes.every(m => m.uv === 0) ? (
                <div className="flex flex-col justify-center items-center h-64 text-gray-400">
                  <ClipboardList size={48} className="mb-2" />
                  <p>Sin datos para mostrar</p>
                </div>
              ) : (
                <div style={{ width: '100%', height: '300px' }}>
                  <BarChartLayout
                    data={consultasPorMes}
                    isAnimationActive={false}
                    bar1Key="uv"
                    bar1Name="Consultas"
                    bar1Color="#3B82F6"
                  />
                </div>
              )}
            </div>
          </div>

          <InfoCard
            title="Registro de Mascotas"
            modalName="modal-registrar-mascota"
            icon={iconoAgregar}
          >
            <TablaMascotas
              mascotas={mascotasMock}
              onEditar={handleEditar}
              onSolicitarEstado={handleEstado}
            />
          </InfoCard>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 mt-8">
            <InfoCard
              title="Historial Clínico Reciente"
              modalName="modal-historial-clinico"
              icon={iconoAgregar}
            >
              {/* Filtros por tipo de consulta */}
              <div className="flex gap-2 mb-4 flex-wrap">
                {(['Todos', 'Consulta', 'Tratamiento', 'Vacuna'] as const).map((tipo) => (
                  <button
                    key={tipo}
                    onClick={() => setFiltroTipo(tipo)}
                    className={`btn btn-xs ${
                      filtroTipo === tipo ? 'btn-primary' : 'btn-ghost'
                    }`}
                  >
                    {tipo}
                  </button>
                ))}
              </div>

              {loadingHistorial ? (
                <div className="flex justify-center items-center py-8">
                  <span className="loading loading-spinner loading-lg"></span>
                </div>
              ) : historialesFiltrados.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <ClipboardList className="mx-auto mb-3 text-gray-400" size={48} />
                  <p className="text-lg font-semibold">Historial Clínico vacío</p>
                  <p className="text-sm mt-2">
                    {filtroTipo === 'Todos' 
                      ? 'No hay registros para mostrar' 
                      : `No hay registros de tipo "${filtroTipo}"`}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {historialesFiltrados.slice(0, 5).map((h) => (
                    <div
                      key={h.id}
                      className="border-l-4 border-blue-500 pl-4 py-2 hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            {(() => {
                              const config = getTipoConfig(h.tipo);
                              const IconComponent = config.icon;
                              return (
                                <span className={`badge badge-sm ${config.badgeClass} gap-2 text-white`}>
                                  <IconComponent size={14} />
                                  {h.tipo}
                                </span>
                              );
                            })()}
                          </div>
                          <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                            {h.diagnostico}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            Dr. {h.veterinario}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-500">{h.fecha}</span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleVerHistorial(h);
                            }}
                            className="btn btn-xs btn-ghost text-blue-600 hover:text-blue-800"
                            title="Ver detalle completo"
                            type="button"
                          >
                            <Eye size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {historialesFiltrados.length > 5 && (
                    <div className="text-center pt-2">
                      <p className="text-xs text-gray-500">
                        Mostrando 5 de {historialesFiltrados.length} registros
                      </p>
                    </div>
                  )}
                </div>
              )}
            </InfoCard>

            <InfoCard
              title="Vacunas Aplicadas"
              modalName="modal-vacunas"
              icon={iconoAgregar}
            >
              <div className="space-y-3">
                {vacunasMock.map((v) => (
                  <div
                    key={v.id}
                    className="border-l-4 border-purple-500 pl-4 py-2"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="font-semibold text-[#263238]">
                          {v.tipoVacuna}
                        </p>
                        <p className="text-sm text-gray-600">
                          Aplicada: {v.fechaAplicacion}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Próxima: {v.proximaDosis}
                        </p>
                        <p className="text-xs text-gray-500">{v.veterinario}</p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleVerVacuna(v);
                        }}
                        className="btn btn-xs btn-ghost text-purple-600 hover:text-purple-800"
                        title="Ver detalle"
                        type="button"
                      >
                        <Eye size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </InfoCard>
          </div>
        </motion.div>
      </main>

      {/* Modales */}
      <ModalRegistrarMascota />
      <ModalEditarMascota mascota={seleccionada} />
      <ModalConfirmarEstado mascota={seleccionada} accion={accionEstado} />
      <ModalHistorialClinico 
        mascotaId="6399AD92-356B-48CA-9438-6A4B337A87F2" 
        mascotaNombre="Max"
        onGuardado={recargarHistoriales}
      />
      <ModalVacunas />
      <ModalEditarHistorial 
        historial={historialParaEditar} 
        onActualizado={recargarHistoriales}
      />
      <ModalConfirmarEliminarHistorial
        historial={historialParaEliminar}
        onConfirmar={confirmarEliminarHistorial}
      />
      <ModalDetalleHistorial 
        historial={historialSeleccionado}
        historialesTodos={historiales}
        onActualizado={recargarHistoriales}
        onEditar={handleEditarHistorial}
        onEliminar={handleEliminarHistorial}
        rolUsuario={rolUsuario}
      />
      <ModalDetalleVacuna vacuna={vacunaSeleccionada} />
    </div>
  );
});

Mascotas.displayName = "Mascotas";

export default Mascotas;