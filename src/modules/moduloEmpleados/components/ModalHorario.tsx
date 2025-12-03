import {
  Calendar,
  Clock,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState, useEffect, lazy, Suspense, useCallback } from "react";
import type { ReactNode } from "react";
import Modal from "../../../global/components/Modal";
import Button from "../../../global/components/Button";
import { TextAreaField } from "../../../global/components/FormFields";
import {
  obtenerTurnosEmpleado,
  solicitarCambioTurno,
  obtenerCitasEmpleado,
} from "../services/empleadoService";
import type { Turno, CitaEmpleado } from "../types/empleado";

const CalendarioEmpleado = lazy(() => import("./CalendarioEmpleado"));
import { localizerConst } from "../../../layouts/dashBoardLayout/calendar/constants/localizerConstant";

interface ModalHorarioProps {
  isOpen: boolean;
  onClose: () => void;
  empleadoId: string;
  empleadoNombre: string;
}

type Vista = "calendario" | "solicitar" | "libres";
type Mensaje = { tipo: "success" | "error"; texto: string } | null;

const MESES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];
const DIAS_SEMANA = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

export const ModalHorario = ({
  isOpen,
  onClose,
  empleadoId,
  empleadoNombre,
}: ModalHorarioProps) => {
  const [turnos, setTurnos] = useState<Turno[]>([]);
  const [citas, setCitas] = useState<CitaEmpleado[]>([]);
  const [cargando, setCargando] = useState(false);
  const [vista, setVista] = useState<Vista>("calendario");
  const [mesActual, setMesActual] = useState(new Date());
  const [turnoSeleccionado, setTurnoSeleccionado] = useState<Turno | null>(
    null
  );
  const [motivo, setMotivo] = useState("");
  const [mensaje, setMensaje] = useState<Mensaje>(null);

  const cargarDatos = useCallback(async () => {
    setCargando(true);
    const mes = `${mesActual.getFullYear()}-${String(
      mesActual.getMonth() + 1
    ).padStart(2, "0")}`;
    try {
      const [turnosData, citasData] = await Promise.all([
        obtenerTurnosEmpleado(empleadoId, mes),
        obtenerCitasEmpleado(empleadoId, mes),
      ]);
      setTurnos(turnosData);
      setCitas(citasData);
    } catch {
      mostrarMensaje("error", "Error al cargar datos del calendario");
    } finally {
      setCargando(false);
    }
  }, [empleadoId, mesActual]);

  useEffect(() => {
    if (isOpen) cargarDatos();
  }, [isOpen, mesActual, cargarDatos]);
  const mostrarMensaje = (tipo: "success" | "error", texto: string) => {
    setMensaje({ tipo, texto });
    setTimeout(() => setMensaje(null), 3000);
  };
  const handleSolicitarCambio = async () => {
    if (!turnoSeleccionado || !motivo.trim())
      return mostrarMensaje("error", "Seleccione un turno y escriba el motivo");
    try {
      await solicitarCambioTurno({
        empleadoId,
        turnoOriginalId: turnoSeleccionado.id,
        turnoNuevoId: "",
        motivo: motivo.trim(),
      });
      mostrarMensaje(
        "success",
        "Solicitud enviada al Administrador exitosamente"
      );
      setVista("calendario");
      setMotivo("");
      setTurnoSeleccionado(null);
    } catch {
      mostrarMensaje("error", "Error al enviar la solicitud");
    }
  };
  const getDiasDelMes = () => {
    const year = mesActual.getFullYear();
    const month = mesActual.getMonth();
    const primerDia = new Date(year, month, 1);
    const dias: Date[] = [];
    for (let i = primerDia.getDay() - 1; i >= 0; i--)
      dias.push(new Date(year, month, -i));
    for (let i = 1; i <= new Date(year, month + 1, 0).getDate(); i++)
      dias.push(new Date(year, month, i));
    return dias;
  };
  const getTurnoDelDia = (fecha: Date): Turno | null =>
    turnos.find((t) => t.fecha === fecha.toISOString().split("T")[0]) || null;
  const esMesActual = (fecha: Date) =>
    fecha.getMonth() === mesActual.getMonth();
  const cambiarMes = (dir: number) =>
    setMesActual(
      new Date(mesActual.getFullYear(), mesActual.getMonth() + dir, 1)
    );
  const diasMes = getDiasDelMes();
  const stats = {
    total: turnos.length,
    conTurno: diasMes.filter((d) => getTurnoDelDia(d)).length,
    sinTurno: diasMes.filter((d) => esMesActual(d) && !getTurnoDelDia(d))
      .length,
  };

  const Tab = ({
    id,
    icon,
    label,
  }: {
    id: Vista;
    icon: ReactNode;
    label: string;
  }) => (
    <button
      onClick={() => setVista(id)}
      className={`px-4 py-2 font-medium border-b-2 transition-colors ${
        vista === id
          ? "border-blue-600 text-blue-600"
          : "border-transparent text-gray-600 hover:text-gray-900"
      }`}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Mi Horario - ${empleadoNombre}`}
      size="xl"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => cambiarMes(-1)}
            icon={<ChevronLeft className="w-4 h-4" />}
          >
            Anterior
          </Button>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            <span className="text-lg font-semibold text-gray-900">
              {MESES[mesActual.getMonth()]} {mesActual.getFullYear()}
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => cambiarMes(1)}
            iconRight={<ChevronRight className="w-4 h-4" />}
          >
            Siguiente
          </Button>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {[
            { val: stats.total, label: "Turnos asignados", color: "blue" },
            { val: stats.conTurno, label: "Días con turno", color: "green" },
            { val: stats.sinTurno, label: "Días libres", color: "gray" },
          ].map(({ val, label, color }) => (
            <div
              key={label}
              className={`bg-${color}-50 border border-${color}-200 rounded-lg p-3 text-center`}
            >
              <p className={`text-2xl font-bold text-${color}-900`}>{val}</p>
              <p className={`text-xs text-${color}-700`}>{label}</p>
            </div>
          ))}
        </div>
        {mensaje && (
          <div
            className={`px-4 py-3 rounded-lg text-sm flex items-start gap-2 ${
              mensaje.tipo === "error"
                ? "bg-red-50 border border-red-200 text-red-700"
                : "bg-green-50 border border-green-200 text-green-700"
            }`}
          >
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <span>{mensaje.texto}</span>
          </div>
        )}
        <div className="flex gap-2 border-b">
          <Tab
            id="calendario"
            icon={<Calendar className="w-4 h-4 inline mr-2" />}
            label="Calendario"
          />
          <Tab
            id="solicitar"
            icon={<Clock className="w-4 h-4 inline mr-2" />}
            label="Solicitar Cambio"
          />
          <Tab
            id="libres"
            icon={<span className="inline mr-2">📅</span>}
            label="Días Libres"
          />
        </div>
        {cargando ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
          </div>
        ) : (
          <>
            {vista === "calendario" && (
              <Suspense
                fallback={
                  <div className="py-12 text-center text-gray-500">
                    Cargando calendario...
                  </div>
                }
              >
                <CalendarioEmpleado citas={citas} localizer={localizerConst} />
              </Suspense>
            )}
            {vista === "solicitar" && (
              <div className="space-y-4">
                <div className="bg-yellow-50 border-l-4 border-yellow-400 rounded-lg p-4">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-yellow-800">
                      Las solicitudes de cambio de turno deben ser aprobadas por
                      un Administrador
                    </p>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Seleccione el turno a cambiar:
                  </label>
                  <div className="max-h-48 overflow-y-auto space-y-2">
                    {turnos.length === 0 ? (
                      <p className="text-sm text-gray-500 text-center py-4">
                        No hay turnos asignados este mes
                      </p>
                    ) : (
                      turnos.map((turno) => (
                        <button
                          key={turno.id}
                          onClick={() => setTurnoSeleccionado(turno)}
                          className={`w-full text-left p-3 rounded-lg border-2 transition-colors ${
                            turnoSeleccionado?.id === turno.id
                              ? "border-blue-500 bg-blue-50"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="font-semibold text-gray-900">
                                {turno.fecha}
                              </p>
                              <p className="text-sm text-gray-600">
                                {turno.horaInicio} - {turno.horaFin}
                              </p>
                            </div>
                            <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                              {turno.tipo}
                            </span>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </div>
                <TextAreaField
                  label="Motivo del cambio"
                  value={motivo}
                  onChange={(e) => setMotivo(e.target.value)}
                  placeholder="Explique brevemente el motivo de su solicitud"
                  rows={4}
                  required
                />
                <Button
                  variant="primary"
                  onClick={handleSolicitarCambio}
                  disabled={!turnoSeleccionado || !motivo.trim()}
                  fullWidth
                >
                  Enviar Solicitud
                </Button>
              </div>
            )}
            {vista === "libres" && (
              <div className="space-y-3">
                {diasMes
                  .filter((d) => esMesActual(d) && !getTurnoDelDia(d))
                  .map((dia) => (
                    <div
                      key={dia.toISOString()}
                      className="bg-green-50 border border-green-200 rounded-lg p-3"
                    >
                      <p className="font-semibold text-green-900">
                        {DIAS_SEMANA[dia.getDay()]}, {dia.getDate()} de{" "}
                        {MESES[dia.getMonth()]}
                      </p>
                      <p className="text-sm text-green-700">
                        Día libre - Sin turno asignado
                      </p>
                    </div>
                  ))}
                {stats.sinTurno === 0 && (
                  <p className="text-center text-gray-500 py-8">
                    No hay días libres este mes
                  </p>
                )}
              </div>
            )}
          </>
        )}
        <div className="flex justify-end pt-4 border-t">
          <Button variant="primary" onClick={onClose}>
            Cerrar
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ModalHorario;
