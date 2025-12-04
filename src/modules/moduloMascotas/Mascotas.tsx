import { motion } from "framer-motion";
import { memo, useMemo, useState, type JSX } from "react";
import type { Mascota, HistorialClinico, Vacuna } from "./types/mascota";
import Header from "../../layouts/dashBoardLayout/Header/Header";
import Cards from "../../layouts/dashBoardLayout/cards/Cards";
import PieChartBoard from "../../layouts/dashBoardLayout/charts/PieChartBoard";
import BarChartLayout from "../../layouts/dashBoardLayout/charts/BarChartLayout";
import BtnAgregar from "../../global/components/BTN/BtnAgregar";
import { CirclePlus, Eye } from "lucide-react";
import TablaMascotas from "./components/TablaMascotas";
import ModalRegistrarMascota from "./components/ModalRegistrarMascota";
import ModalHistorialClinico from "./components/ModalHistorialClinico";
import ModalVacunas from "./components/ModalVacunas";
import ModalEditarMascota from "./components/ModalEditarMascota";
import ModalConfirmarEstado from "./components/ModalConfirmarEstado";
import ModalDetalleHistorial from "./components/ModalDetalleHistorial";
import ModalDetalleVacuna from "./components/ModalDetalleVacuna";
import {
  metricasMascotas,
  mascotasMock,
  chartEspecies,
  chartConsultas,
  historialMock,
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
    icon: JSX.Element;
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
  const [accionEstado, setAccionEstado] = useState<
    "Activar" | "Inactivar" | null
  >(null);
  const [historialSeleccionado, setHistorialSeleccionado] =
    useState<HistorialClinico | null>(null);
  const [vacunaSeleccionada, setVacunaSeleccionada] = useState<Vacuna | null>(
    null
  );

  const abrirModal = (id: string) => {
    const el = document.getElementById(id) as HTMLInputElement | null;
    if (el) el.checked = true;
  };

  const handleEditar = (m: Mascota) => {
    setSeleccionada(m);
    abrirModal("modal-editar-mascota");
  };

  const handleEstado = (m: Mascota) => {
    setSeleccionada(m);
    setAccionEstado(m.estado === "Activa" ? "Inactivar" : "Activar");
    abrirModal("modal-confirmar-estado");
  };

  const handleVerHistorial = (h: HistorialClinico) => {
    setHistorialSeleccionado(h);
    abrirModal("modal-detalle-historial");
  };

  const handleVerVacuna = (v: Vacuna) => {
    setVacunaSeleccionada(v);
    abrirModal("modal-detalle-vacuna");
  };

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
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4 text-[#263238]">
                Distribución por Especie
              </h2>
              <PieChartBoard
                orderStatusData={chartEspecies}
                COLORS={CHART_COLORS}
              />
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4 text-[#263238]">
                Consultas y Vacunas (Últimos 6 meses)
              </h2>
              <BarChartLayout
                data={chartConsultas}
                isAnimationActive={false}
                bar1Key="uv"
                bar1Name="Consultas"
                bar1Color="#3B82F6"
                bar2Key="pv"
                bar2Name="Vacunas"
                bar2Color="#8B5CF6"
              />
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
              <div className="space-y-3">
                {historialMock.map((h) => (
                  <div
                    key={h.id}
                    className="border-l-4 border-blue-500 pl-4 py-2"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="font-semibold text-[#263238]">{h.tipo}</p>
                        <p className="text-sm text-gray-600">{h.diagnostico}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {h.veterinario}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">{h.fecha}</span>
                        <button
                          onClick={() => handleVerHistorial(h)}
                          className="btn btn-xs btn-ghost text-blue-600 hover:text-blue-800"
                          title="Ver detalle"
                        >
                          <Eye size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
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
                        onClick={() => handleVerVacuna(v)}
                        className="btn btn-xs btn-ghost text-purple-600 hover:text-purple-800"
                        title="Ver detalle"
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

      <ModalRegistrarMascota />
      <ModalEditarMascota mascota={seleccionada} />
      <ModalConfirmarEstado mascota={seleccionada} accion={accionEstado} />
      <ModalHistorialClinico />
      <ModalVacunas />
      <ModalDetalleHistorial historial={historialSeleccionado} />
      <ModalDetalleVacuna vacuna={vacunaSeleccionada} />
    </div>
  );
});

Mascotas.displayName = "Mascotas";

export default Mascotas;
