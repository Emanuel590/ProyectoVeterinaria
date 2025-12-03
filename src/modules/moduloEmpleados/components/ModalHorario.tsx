import { X, Calendar, Clock, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";
import type {
  Turno,
  SolicitudCambioTurno,
  CitaEmpleado,
} from "../types/empleado";
import {
  obtenerTurnosEmpleado,
  solicitarCambioTurno,
  obtenerCitasEmpleado,
} from "../services/empleadoService";
import CalendarioEmpleado from "./CalendarioEmpleado";
import { localizerConst } from "../../../layouts/dashBoardLayout/calendar/constants/localizerConstant";

interface ModalHorarioProps {
  isOpen: boolean;
  onClose: () => void;
  empleadoId: string;
  empleadoNombre: string;
}

const ModalHorario = ({
  isOpen,
  onClose,
  empleadoId,
  empleadoNombre,
}: ModalHorarioProps) => {
  const [turnos, setTurnos] = useState<Turno[]>([]);
  const [citas, setCitas] = useState<CitaEmpleado[]>([]);
  const [cargando, setCargando] = useState(false);
  const [vistaActual, setVistaActual] = useState<
    "calendario" | "solicitar" | "libres"
  >("calendario");
  const [mesActual, setMesActual] = useState(new Date());
  const [turnoSeleccionado, setTurnoSeleccionado] = useState<Turno | null>(
    null
  );
  const [motivo, setMotivo] = useState("");
  const [mensaje, setMensaje] = useState<{
    tipo: "success" | "error";
    texto: string;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      cargarTurnos();
      cargarCitas();
    }
  }, [isOpen, mesActual]);

  const cargarTurnos = async () => {
    setCargando(true);
    try {
      const mes = `${mesActual.getFullYear()}-${String(
        mesActual.getMonth() + 1
      ).padStart(2, "0")}`;
      const data = await obtenerTurnosEmpleado(empleadoId, mes);
      setTurnos(data);
    } catch (error) {
      mostrarMensaje("error", "Error al cargar los turnos");
    } finally {
      setCargando(false);
    }
  };

  const cargarCitas = async () => {
    try {
      const mes = `${mesActual.getFullYear()}-${String(
        mesActual.getMonth() + 1
      ).padStart(2, "0")}`;
      const data = await obtenerCitasEmpleado(empleadoId, mes);
      setCitas(data);
    } catch (error) {
      mostrarMensaje("error", "Error al cargar las citas");
    }
  };

  const mostrarMensaje = (tipo: "success" | "error", texto: string) => {
    setMensaje({ tipo, texto });
    setTimeout(() => setMensaje(null), 3000);
  };

  const handleSolicitarCambio = async () => {
    if (!turnoSeleccionado || !motivo.trim()) {
      mostrarMensaje("error", "Seleccione un turno y escriba el motivo");
      return;
    }

    try {
      await solicitarCambioTurno({
        id: "",
        empleadoId,
        turnoOriginalId: turnoSeleccionado.id,
        turnoNuevoId: "", // En producción se seleccionaría otro turno
        motivo: motivo.trim(),
        estado: "Pendiente",
        fechaSolicitud: new Date().toISOString(),
      });
      mostrarMensaje(
        "success",
        "Solicitud enviada al Administrador exitosamente"
      );
      setVistaActual("calendario");
      setMotivo("");
      setTurnoSeleccionado(null);
    } catch (error) {
      mostrarMensaje("error", "Error al enviar la solicitud");
    }
  };

  const getDiasDelMes = () => {
    const year = mesActual.getFullYear();
    const month = mesActual.getMonth();
    const primerDia = new Date(year, month, 1);
    const ultimoDia = new Date(year, month + 1, 0);
    const dias: Date[] = [];

    // Días del mes anterior para completar la primera semana
    const diaSemana = primerDia.getDay();
    for (let i = diaSemana - 1; i >= 0; i--) {
      const fecha = new Date(year, month, -i);
      dias.push(fecha);
    }

    // Días del mes actual
    for (let i = 1; i <= ultimoDia.getDate(); i++) {
      dias.push(new Date(year, month, i));
    }

    return dias;
  };

  const getTurnoDelDia = (fecha: Date): Turno | null => {
    const fechaStr = fecha.toISOString().split("T")[0];
    return turnos.find((t) => t.fecha === fechaStr) || null;
  };

  const esMesActual = (fecha: Date) =>
    fecha.getMonth() === mesActual.getMonth();

  const diasSemana = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  const meses = [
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

  const cambiarMes = (direccion: number) => {
    setMesActual(
      new Date(mesActual.getFullYear(), mesActual.getMonth() + direccion, 1)
    );
  };

  const diasLibres = turnos.length === 0;
  const diasConTurno = getDiasDelMes().filter(
    (d) => getTurnoDelDia(d) !== null
  ).length;
  const diasSinTurno = getDiasDelMes().filter(
    (d) => esMesActual(d) && getTurnoDelDia(d) === null
  ).length;

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-6 border-b">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Mi Horario - {empleadoNombre}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {meses[mesActual.getMonth()]} {mesActual.getFullYear()}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
            aria-label="Cerrar"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {mensaje && (
          <div
            className={`mx-6 mt-4 p-3 rounded-lg ${
              mensaje.tipo === "success"
                ? "bg-green-100 text-green-700 border border-green-400"
                : "bg-red-100 text-red-700 border border-red-400"
            }`}
          >
            {mensaje.texto}
          </div>
        )}

        {/* Navegación de vistas */}
        <div className="flex gap-2 p-6 border-b">
          <button
            onClick={() => setVistaActual("calendario")}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              vistaActual === "calendario"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <Calendar className="w-4 h-4 inline mr-2" />
            Visualizar Horario
          </button>
          <button
            onClick={() => setVistaActual("solicitar")}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              vistaActual === "solicitar"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <Clock className="w-4 h-4 inline mr-2" />
            Solicitar Cambio
          </button>
          <button
            onClick={() => setVistaActual("libres")}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              vistaActual === "libres"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <AlertCircle className="w-4 h-4 inline mr-2" />
            Días Sin Turno
          </button>
        </div>

        <div className="p-6">
          {cargando ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Cargando turnos...</p>
            </div>
          ) : vistaActual === "calendario" ? (
            <>
              {/* Calendario con vista por hora usando CalendarioEmpleado */}
              <div className="mb-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <p className="text-sm text-blue-800">
                    <strong>Vista de Calendario:</strong> Puede cambiar entre
                    vista de mes, semana, día o agenda. Use las vistas de
                    "Semana" o "Día" para ver las citas específicas por hora.
                    Haga click en un día del mes para ver el listado completo de
                    eventos.
                  </p>
                </div>

                <CalendarioEmpleado citas={citas} localizer={localizerConst} />
              </div>

              {/* Resumen de citas */}
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {citas.filter((c) => c.tipo === "Cita").length}
                  </div>
                  <div className="text-sm text-gray-600">Citas</div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {citas.filter((c) => c.tipo === "Turno").length}
                  </div>
                  <div className="text-sm text-gray-600">Turnos</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {diasConTurno}
                  </div>
                  <div className="text-sm text-gray-600">Días con turno</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-gray-600">
                    {diasSinTurno}
                  </div>
                  <div className="text-sm text-gray-600">Días libres</div>
                </div>
              </div>

              {/* Lista de citas del día */}
              {citas.filter((c) => c.tipo === "Cita").length > 0 && (
                <div className="mt-6">
                  <h4 className="text-lg font-semibold mb-3">Próximas Citas</h4>
                  <div className="space-y-2">
                    {citas
                      .filter((c) => c.tipo === "Cita")
                      .sort((a, b) => a.inicio.getTime() - b.inicio.getTime())
                      .slice(0, 5)
                      .map((cita) => (
                        <div
                          key={cita.id}
                          className="bg-white border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-medium text-gray-900">
                                {cita.cliente}
                              </p>
                              {cita.mascota && (
                                <p className="text-sm text-gray-600">
                                  Mascota: {cita.mascota}
                                </p>
                              )}
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium text-blue-600">
                                {cita.inicio.toLocaleDateString("es-ES", {
                                  day: "2-digit",
                                  month: "short",
                                })}
                              </p>
                              <p className="text-xs text-gray-500">
                                {cita.inicio.toLocaleTimeString("es-ES", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}{" "}
                                -{" "}
                                {cita.fin.toLocaleTimeString("es-ES", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </>
          ) : vistaActual === "solicitar" ? (
            <div className="max-w-2xl mx-auto">
              <h3 className="text-lg font-semibold mb-4">
                Solicitar Cambio de Turno
              </h3>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Seleccione el turno que desea cambiar
                </label>
                <select
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={turnoSeleccionado?.id || ""}
                  onChange={(e) => {
                    const turno = turnos.find((t) => t.id === e.target.value);
                    setTurnoSeleccionado(turno || null);
                  }}
                >
                  <option value="">-- Seleccione un turno --</option>
                  {turnos.map((turno) => (
                    <option key={turno.id} value={turno.id}>
                      {turno.fecha} - {turno.tipo} ({turno.horaInicio} -{" "}
                      {turno.horaFin})
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Motivo del cambio <span className="text-red-500">*</span>
                </label>
                <textarea
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  rows={4}
                  placeholder="Explique el motivo de su solicitud de cambio de turno..."
                  value={motivo}
                  onChange={(e) => setMotivo(e.target.value)}
                />
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                <p className="text-sm text-yellow-800">
                  <strong>Nota:</strong> Su solicitud será enviada al
                  Administrador para su aprobación. Recibirá una notificación
                  con la respuesta.
                </p>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => {
                    setVistaActual("calendario");
                    setMotivo("");
                    setTurnoSeleccionado(null);
                  }}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSolicitarCambio}
                  disabled={!turnoSeleccionado || !motivo.trim()}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Enviar Solicitud
                </button>
              </div>
            </div>
          ) : (
            <div>
              <h3 className="text-lg font-semibold mb-4">
                Días Sin Turno Asignado
              </h3>

              {diasSinTurno > 0 ? (
                <>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                    <p className="text-sm text-yellow-800">
                      <strong>¡Atención!</strong> Tiene {diasSinTurno} día(s)
                      sin turno asignado en el mes de{" "}
                      {meses[mesActual.getMonth()]}.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {getDiasDelMes()
                      .filter((d) => esMesActual(d) && !getTurnoDelDia(d))
                      .map((fecha, idx) => (
                        <div
                          key={idx}
                          className="border-2 border-red-200 bg-red-50 rounded-lg p-3 text-center"
                        >
                          <div className="font-semibold text-red-700">
                            {diasSemana[fecha.getDay()]}
                          </div>
                          <div className="text-2xl font-bold text-red-600">
                            {fecha.getDate()}
                          </div>
                          <div className="text-xs text-red-600 mt-1">
                            Día No Laboral
                          </div>
                        </div>
                      ))}
                  </div>

                  <p className="text-sm text-gray-600 mt-4">
                    Los días marcados en rojo indican que no tiene turno
                    asignado. Si considera que es un error, contacte al
                    Administrador.
                  </p>
                </>
              ) : (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                  <div className="text-green-600 mb-2">
                    <Calendar className="w-12 h-12 mx-auto" />
                  </div>
                  <p className="text-lg font-semibold text-green-800">
                    ¡Todo en orden!
                  </p>
                  <p className="text-sm text-green-700 mt-2">
                    Todos los días del mes tienen turno asignado.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModalHorario;
