import { motion } from "framer-motion";
import { memo, useMemo, useState, useEffect, useCallback } from "react";
import type { Mascota, HistorialClinico, Vacuna } from "./types/mascota";
import Header from "../../layouts/dashBoardLayout/Header/Header";
import Cards from "../../layouts/dashBoardLayout/cards/Cards";
import PieChartBoard from "../../layouts/dashBoardLayout/charts/PieChartBoard";
import BarChartLayout from "../../layouts/dashBoardLayout/charts/BarChartLayout";
import BtnAgregar from "../../global/components/BTN/BtnAgregar";
import { CirclePlus, Eye, ClipboardList, Syringe, PawPrint, Search, Edit, Power, PowerOff } from "lucide-react";
import ModalRegistrarMascota from "./components/ModalRegistrarMascota";
import ModalHistorialClinico from "./components/ModalHistorialClinico";
import ModalVacunas from "./components/ModalVacunas";
import ModalEditarMascota from "./components/ModalEditarMascota";
import ModalConfirmarEstado from "./components/ModalConfirmarEstado";
import ModalDetalleHistorial from "./components/ModalDetalleHistorial";
import ModalDetalleVacuna from "./components/ModalDetalleVacuna";
import { useHistorialClinico } from "./hooks/useHistorialClinico";
import { useEstadisticasHistorial } from "./hooks/useEstadisticasHistorial";
import { useMetricasMascotas } from "./hooks/useMetricasMascotas";
import ModalEditarHistorial from "./components/ModalEditarHistorial";
import ModalConfirmarEliminarHistorial from "./components/ModalConfirmarEliminarHistorial";
import { getTipoConfig } from "./utils/historialTipoHelper";
import { useVacunas } from "../moduloVacunas/hooks/useVacunas";
import { useMascotas } from "./hooks/useMascotas";

const CHART_COLORS = ["#3B82F6", "#8B5CF6", "#10B981"];

const Mascotas = memo(() => {
  const [seleccionada, setSeleccionada] = useState<Mascota | null>(null);
  const [accionEstado, setAccionEstado] = useState<"Activar" | "Inactivar" | null>(null);
  const [historialSeleccionado, setHistorialSeleccionado] = useState<HistorialClinico | null>(null);
  const [vacunaSeleccionada, setVacunaSeleccionada] = useState<Vacuna | null>(null);
  const [historialParaEditar, setHistorialParaEditar] = useState<HistorialClinico | null>(null);
  const [historialParaEliminar, setHistorialParaEliminar] = useState<HistorialClinico | null>(null);
  const [filtroTipo, setFiltroTipo] = useState<'Todos' | 'Consulta' | 'Tratamiento' | 'Vacuna'>('Todos');
  const [tabActiva, setTabActiva] = useState<'mascotas' | 'historial' | 'vacunas'>('mascotas');
  const [busquedaMascota, setBusquedaMascota] = useState("");
  const [mostrarInactivas, setMostrarInactivas] = useState(false);
  const [modalHistorialAbierto, setModalHistorialAbierto] = useState(false);
  const [mascotaParaHistorial, setMascotaParaHistorial] = useState<{ id: string; nombre: string } | null>(null);

  // Hook para obtener mascotas reales del backend
  const { mascotas, loading: loadingMascotas, recargar: recargarMascotas } = useMascotas(mostrarInactivas);

  // Hook para obtener historiales reales
  const { obtenerTodos, eliminar, loading: loadingHistorial } = useHistorialClinico();
  const [historiales, setHistoriales] = useState<HistorialClinico[]>([]);

  // Hook para obtener vacunas reales
  const { vacunas, loading: loadingVacunas, refetch: recargarVacunas } = useVacunas();

  // Métricas calculadas dinámicamente desde datos reales
  const metricasMascotas = useMetricasMascotas(
    mascotas.length, // Total de mascotas desde el backend
    historiales,
    vacunas
  );

  // Rol hardcodeado (en el futuro vendrá del contexto de autenticación)
  const rolUsuario: "Veterinario" | "Recepcionista" = "Veterinario";

  // Historiales filtrados - Memoizado para evitar re-renders
  const historialesFiltrados = useMemo(() => {
    return historiales.filter(h => 
      filtroTipo === 'Todos' ? true : h.tipo === filtroTipo
    );
  }, [historiales, filtroTipo]);

  // Mascotas filtradas - Memoizado
  const mascotasFiltradas = useMemo(() => {
    const termino = busquedaMascota.toLowerCase().trim();
    if (!termino) return mascotas;
    
    return mascotas.filter(m =>
      m.nombre.toLowerCase().includes(termino) ||
      m.especie.toLowerCase().includes(termino) ||
      m.raza.toLowerCase().includes(termino) ||
      m.clienteNombre.toLowerCase().includes(termino)
    );
  }, [busquedaMascota, mascotas]);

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
            {(loadingMascotas || loadingHistorial || loadingVacunas) ? (
              // Mostrar skeleton mientras cargan los datos
              [1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white p-6 rounded-lg shadow-md animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                </div>
              ))
            ) : (
              metricasMascotas.map((item) => (
                <Cards
                  key={item.titulo}
                  nombre={item.titulo}
                  icon={item.icono}
                  color={item.color}
                  valor={item.valor}
                />
              ))
            )}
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

          {/* Sección unificada con Tabs: Mascotas, Historial Clínico y Vacunas */}
          <div className="bg-white p-6 rounded-lg shadow-md mt-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-[#263238]">
                Información Médica
              </h2>
            </div>

            {/* Tabs Navigation */}
            <div className="tabs tabs-boxed bg-gray-100 mb-6">
              <button
                className={`tab tab-lg ${tabActiva === 'mascotas' ? 'tab-active' : ''}`}
                onClick={() => setTabActiva('mascotas')}
              >
                <PawPrint size={18} className="mr-2" />
                Mascotas
              </button>
              <button
                className={`tab tab-lg ${tabActiva === 'historial' ? 'tab-active' : ''}`}
                onClick={() => setTabActiva('historial')}
              >
                <ClipboardList size={18} className="mr-2" />
                Historial Clínico
              </button>
              <button
                className={`tab tab-lg ${tabActiva === 'vacunas' ? 'tab-active' : ''}`}
                onClick={() => setTabActiva('vacunas')}
              >
                <Syringe size={18} className="mr-2" />
                Vacunas Aplicadas
              </button>
            </div>

            {/* Tab Content: Mascotas */}
            {tabActiva === 'mascotas' && (
              <div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                  <div className="flex-1 flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full">
                    <div className="relative flex-1 w-full">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        placeholder="Buscar por nombre, especie, raza o dueño..."
                        className="input input-bordered input-sm w-full pl-10"
                        value={busquedaMascota}
                        onChange={(e) => setBusquedaMascota(e.target.value)}
                      />
                    </div>
                    <div className="form-control">
                      <label className="label cursor-pointer gap-2">
                        <input
                          type="checkbox"
                          className="checkbox checkbox-sm checkbox-primary"
                          checked={mostrarInactivas}
                          onChange={(e) => setMostrarInactivas(e.target.checked)}
                        />
                        <span className="label-text whitespace-nowrap">Mostrar Inactivos</span>
                      </label>
                    </div>
                  </div>
                  <BtnAgregar 
                    icon={<CirclePlus />} 
                    title="Mascota" 
                    modalName="modal-registrar-mascota" 
                  />
                </div>

                {loadingMascotas ? (
                  <div className="flex justify-center items-center py-12">
                    <div className="loading loading-spinner loading-lg text-blue-500"></div>
                    <span className="ml-3 text-gray-600">Cargando mascotas...</span>
                  </div>
                ) : mascotasFiltradas.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <PawPrint className="mx-auto mb-3 text-gray-400" size={48} />
                    <p className="text-lg font-semibold">
                      {busquedaMascota ? 'No se encontraron mascotas' : 'No hay mascotas registradas'}
                    </p>
                    <p className="text-sm mt-2">
                      {busquedaMascota 
                        ? `No hay resultados para "${busquedaMascota}"` 
                        : 'Agrega la primera mascota al sistema'}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {mascotasFiltradas.slice(0, 5).map((m) => {
                      const activa = m.estado === "Activa";
                      const colores: Record<string, string> = {
                        Activa: "badge-success",
                        Inactiva: "badge-warning",
                        Fallecida: "badge-error",
                      };
                      return (
                        <div
                          key={m.id}
                          className="border-l-4 border-blue-500 pl-6 py-4 hover:bg-gray-50 transition-colors rounded-r shadow-sm"
                        >
                          <div className="flex justify-between items-center gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-3">
                                <PawPrint size={22} className="text-blue-500" />
                                <span className="font-bold text-[#263238] text-xl">
                                  {m.nombre}
                                </span>
                                <span className={`badge badge-md ${colores[m.estado] || 'badge-ghost'} gap-2 text-white font-semibold`}>
                                  {m.estado}
                                </span>
                              </div>
                              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-base text-gray-700 mt-3">
                                <p><span className="font-semibold">Especie:</span> {m.especie}</p>
                                <p><span className="font-semibold">Raza:</span> {m.raza}</p>
                                <p><span className="font-semibold">Edad:</span> {m.edad} años</p>
                                <p><span className="font-semibold">Dueño:</span> {m.clienteNombre}</p>
                              </div>
                              <p className="text-sm text-gray-500 mt-3">
                                Registrado: {new Date(m.fechaRegistro).toLocaleDateString('es-CR')}
                              </p>
                            </div>
                            <div className="flex items-start gap-3">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleEditar(m);
                                }}
                                className="btn btn-sm btn-ghost text-blue-600 hover:text-blue-800 hover:bg-blue-50 flex-col gap-1 h-auto py-2 px-3"
                                title="Editar mascota"
                                type="button"
                              >
                                <Edit size={20} />
                                <span className="text-xs font-medium">Editar</span>
                              </button>
                              {activa ? (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEstado(m);
                                  }}
                                  className="btn btn-sm btn-ghost text-red-600 hover:text-red-800 hover:bg-red-50 flex-col gap-1 h-auto py-2 px-3"
                                  title="Inactivar"
                                  type="button"
                                >
                                  <PowerOff size={20} />
                                  <span className="text-xs font-medium">Inactivar</span>
                                </button>
                              ) : (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEstado(m);
                                  }}
                                  className="btn btn-sm btn-ghost text-green-600 hover:text-green-800 hover:bg-green-50 flex-col gap-1 h-auto py-2 px-3"
                                  title="Activar"
                                  type="button"
                                >
                                  <Power size={20} />
                                  <span className="text-xs font-medium">Activar</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    
                    {mascotasFiltradas.length > 5 && (
                      <div className="text-center pt-2">
                        <p className="text-xs text-gray-500">
                          Mostrando 5 de {mascotasFiltradas.length} mascotas
                          {busquedaMascota && ` para "${busquedaMascota}"`}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Tab Content: Historial Clínico */}
            {tabActiva === 'historial' && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-2 flex-wrap">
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
                  <button
                    onClick={() => {
                      // En el futuro esto se basará en la mascota seleccionada
                      setMascotaParaHistorial({ 
                        id: "6399AD92-356B-48CA-9438-6A4B337A87F2", 
                        nombre: "Max" 
                      });
                      setModalHistorialAbierto(true);
                    }}
                    className="btn rounded-2xl cursor-pointer"
                  >
                    <CirclePlus /> Historial Clínico
                  </button>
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
                        className="border-l-4 border-blue-500 pl-4 py-2 hover:bg-gray-50 transition-colors cursor-pointer rounded-r"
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
              </div>
            )}

            {/* Tab Content: Vacunas */}
            {tabActiva === 'vacunas' && (
              <div>
                <div className="flex justify-end mb-4">
                  <BtnAgregar 
                    icon={<CirclePlus />} 
                    title="Vacuna" 
                    modalName="modal-vacunas" 
                  />
                </div>

                {loadingVacunas ? (
                  <div className="flex justify-center items-center py-8">
                    <span className="loading loading-spinner loading-lg text-purple-600"></span>
                  </div>
                ) : vacunas.length === 0 ? (
                  <div className="flex flex-col justify-center items-center py-8 text-gray-400">
                    <Syringe size={48} className="mb-2" />
                    <p>No hay vacunas registradas</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {vacunas.slice(0, 5).map((v) => (
                      <div
                        key={v.vacunaMascotaID}
                        className="border-l-4 border-purple-500 pl-4 py-2 hover:bg-gray-50 transition-colors rounded-r"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <p className="font-semibold text-[#263238]">
                              {v.tipoVacuna}
                            </p>
                            <p className="text-sm text-gray-600">
                              Mascota: {v.nombreMascota}
                            </p>
                            <p className="text-sm text-gray-600">
                              Aplicada: {new Date(v.fechaAplicacion).toLocaleDateString('es-CR')}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              Próxima: {new Date(v.proximaAplicacion).toLocaleDateString('es-CR')}
                            </p>
                            <p className="text-xs text-gray-500">{v.nombreEmpleado}</p>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleVerVacuna({
                                id: v.vacunaMascotaID,
                                mascotaId: v.mascotaID,
                                tipoVacuna: v.tipoVacuna,
                                fechaAplicacion: new Date(v.fechaAplicacion).toLocaleDateString('es-CR'),
                                proximaDosis: new Date(v.proximaAplicacion).toLocaleDateString('es-CR'),
                                veterinario: v.nombreEmpleado
                              });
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
                    
                    {vacunas.length > 5 && (
                      <div className="text-center pt-2">
                        <p className="text-xs text-gray-500">
                          Mostrando 5 de {vacunas.length} registros
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </main>

      {/* Modales */}
      <ModalRegistrarMascota />
      <ModalEditarMascota mascota={seleccionada} />
      <ModalConfirmarEstado 
        mascota={seleccionada} 
        accion={accionEstado} 
        onConfirmar={recargarMascotas}
      />
      <ModalHistorialClinico 
        mascotaId={mascotaParaHistorial?.id || ""} 
        mascotaNombre={mascotaParaHistorial?.nombre || ""}
        onGuardado={recargarHistoriales}
        isOpen={modalHistorialAbierto}
        onClose={() => {
          setModalHistorialAbierto(false);
          setMascotaParaHistorial(null);
        }}
      />
      <ModalVacunas onSuccess={recargarVacunas} />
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