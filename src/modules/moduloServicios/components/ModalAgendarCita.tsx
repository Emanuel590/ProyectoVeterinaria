import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Calendar,
  Users,
  AlertCircle,
  CheckCircle2,
  PawPrint,
  Clock,
} from "lucide-react";
import { toast } from "react-toastify";
import type { ServicioDetallado } from "../../../services/serviciosCliente.service";
import { serviciosClienteService } from "../../../services/serviciosCliente.service";
import {
  mascotasService,
  type Mascota,
} from "../../../services/mascotas.service";
import {
  serviciosService,
  type HorarioDisponible,
} from "../../../services/servicios.service";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  servicio: ServicioDetallado;
}

const ModalAgendarCita = ({ isOpen, onClose, servicio }: Props) => {
  const [mascotasUsuario, setMascotasUsuario] = useState<Mascota[]>([]);
  const [cargandoMascotas, setCargandoMascotas] = useState(true);
  const [mascotasSeleccionadas, setMascotasSeleccionadas] = useState<string[]>(
    [],
  );
  const [horarios, setHorarios] = useState<HorarioDisponible[]>([]);
  const [cargandoHorarios, setCargandoHorarios] = useState(false);
  const [formData, setFormData] = useState({
    especieID: 0,
    nMascotas: 1,
    fecha: "",
    hora: "",
  });
  const [validando, setValidando] = useState(false);
  const [disponibilidad, setDisponibilidad] = useState<{
    disponible: boolean;
    mensaje: string;
  } | null>(null);
  const [enviando, setEnviando] = useState(false);

  // UserID hardcodeado - en producción vendría del contexto de autenticación
  const userID = "6399AD92-356B-48CA-9438-6A4B337A87F2";

  // Cargar mascotas del usuario cuando se abre el modal
  useEffect(() => {
    if (isOpen) {
      cargarMascotasUsuario();
    }
  }, [isOpen]);

  // Cargar horarios cuando se selecciona una fecha
  useEffect(() => {
    if (formData.fecha) {
      cargarHorarios(formData.fecha);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.fecha]);

  const cargarMascotasUsuario = async () => {
    try {
      setCargandoMascotas(true);
      const mascotas = await mascotasService.obtenerMascotasPorUsuario(userID);
      // Filtrar solo mascotas activas
      const mascotasActivas = mascotas.filter((m) => m.estadoID === 1);
      setMascotasUsuario(mascotasActivas);
    } catch (error) {
      console.error("Error al cargar mascotas:", error);
      setMascotasUsuario([]);
    } finally {
      setCargandoMascotas(false);
    }
  };

  const cargarHorarios = async (fecha: string) => {
    try {
      setCargandoHorarios(true);
      const horariosDisponibles =
        await serviciosService.obtenerHorariosDisponiblesPorFecha(fecha);
      setHorarios(horariosDisponibles);
      // Limpiar hora seleccionada si ya no está disponible
      if (
        formData.hora &&
        !horariosDisponibles.find(
          (h) => h.hora === formData.hora && h.disponible,
        )
      ) {
        setFormData((prev) => ({ ...prev, hora: "" }));
        setDisponibilidad(null);
      }
    } catch (error) {
      console.error("Error al cargar horarios:", error);
      toast.error("Error al cargar horarios disponibles");
      setHorarios([]);
    } finally {
      setCargandoHorarios(false);
    }
  };

  const toggleMascota = (mascotaID: string) => {
    setMascotasSeleccionadas((prev) => {
      if (prev.includes(mascotaID)) {
        return prev.filter((id) => id !== mascotaID);
      } else {
        return [...prev, mascotaID];
      }
    });
  };

  const validarDisponibilidad = async () => {
    if (!formData.fecha || !formData.hora) {
      return;
    }

    // Validar que la hora no sea en el pasado
    const fechaHoraSeleccionada = new Date(
      `${formData.fecha}T${formData.hora}:00`,
    );
    const ahora = new Date();

    if (fechaHoraSeleccionada <= ahora) {
      setDisponibilidad({
        disponible: false,
        mensaje:
          "✗ No puedes agendar una cita en el pasado o en la hora actual",
      });
      return;
    }

    // Validar mascotas
    if (mascotasUsuario.length > 0) {
      if (mascotasSeleccionadas.length === 0) {
        return;
      }
    } else {
      if (!formData.especieID || formData.nMascotas < 1) {
        return;
      }
    }

    try {
      setValidando(true);
      const fechaHora = `${formData.fecha}T${formData.hora}:00`;
      const result = await serviciosClienteService.validarDisponibilidad(
        fechaHora,
        servicio.servicioID,
      );

      if (result.disponible) {
        setDisponibilidad({
          disponible: true,
          mensaje: `✓ Horario disponible (${result.citasEnHorario}/${result.capacidadMaxima} citas agendadas)`,
        });
      } else {
        setDisponibilidad({
          disponible: false,
          mensaje: `✗ Horario no disponible. Capacidad máxima alcanzada (${result.citasEnHorario}/${result.capacidadMaxima})`,
        });
      }
    } catch (error) {
      console.error("Error al validar disponibilidad:", error);
      setDisponibilidad({
        disponible: false,
        mensaje: "✗ Error al validar disponibilidad",
      });
    } finally {
      setValidando(false);
    }
  };

  // Validar automáticamente cuando cambia la hora
  useEffect(() => {
    if (formData.fecha && formData.hora) {
      validarDisponibilidad();
    } else {
      setDisponibilidad(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.hora, mascotasSeleccionadas]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!disponibilidad?.disponible) {
      toast.error("Por favor valida la disponibilidad del horario");
      return;
    }

    try {
      setEnviando(true);

      const fechaHora = `${formData.fecha}T${formData.hora}:00`;

      // Determinar el número de mascotas para guardar
      const numMascotas =
        mascotasUsuario.length > 0
          ? mascotasSeleccionadas.length
          : formData.nMascotas;

      // Derivar especieID de la primera mascota seleccionada, o del select manual
      const tipoEspecie =
        mascotasUsuario.length > 0
          ? (mascotasUsuario.find(
              (m) => m.mascotaID === mascotasSeleccionadas[0],
            )?.especieID ?? 0)
          : formData.especieID;

      // Mascota principal (SP solo acepta una)
      const mascotaPrincipal =
        mascotasSeleccionadas.length > 0 ? mascotasSeleccionadas[0] : undefined;

      await serviciosClienteService.crearCita({
        userID: userID,
        tipo: tipoEspecie,
        mascotaID: mascotaPrincipal,
        nMascotas: numMascotas,
        fecha: fechaHora,
        servicioID: servicio.servicioID,
        estadoID: 1,
      });

      toast.success(
        "¡Cita solicitada exitosamente! Recibirás confirmación próximamente.",
      );
      handleClose();
    } catch (error) {
      toast.error("Error al agendar la cita");
      console.error(error);
    } finally {
      setEnviando(false);
    }
  };

  const handleClose = () => {
    setFormData({
      especieID: 0,
      nMascotas: 1,
      fecha: "",
      hora: "",
    });
    setMascotasSeleccionadas([]);
    setDisponibilidad(null);
    setHorarios([]);
    onClose();
  };

  // Obtener fecha mínima (hoy)
  const fechaMinima = new Date().toISOString().split("T")[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
              <h2 className="text-2xl font-bold text-gray-900">
                Agendar Cita - {servicio.nombre}
              </h2>
              <button
                onClick={handleClose}
                title="Cerrar modal"
                aria-label="Cerrar"
                className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Info del servicio */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span>
                      <strong>Duración estimada:</strong>{" "}
                      {servicio.duracionEstimadaMinutos} minutos
                    </span>
                  </div>
                </div>

                {/* Selección de Mascotas */}
                {cargandoMascotas ? (
                  <div className="flex items-center justify-center py-4">
                    <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    <span className="ml-2 text-gray-600">
                      Cargando mascotas...
                    </span>
                  </div>
                ) : mascotasUsuario.length > 0 ? (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <PawPrint className="w-4 h-4 inline mr-1" />
                      Selecciona tus Mascotas *
                    </label>
                    <div className="space-y-2 max-h-48 overflow-y-auto border border-gray-200 rounded-lg p-3">
                      {mascotasUsuario.map((mascota) => (
                        <label
                          key={mascota.mascotaID}
                          className="flex items-center p-2 hover:bg-gray-50 rounded cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={mascotasSeleccionadas.includes(
                              mascota.mascotaID,
                            )}
                            onChange={() => toggleMascota(mascota.mascotaID)}
                            className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                          />
                          <span className="ml-3 text-sm">
                            <strong>{mascota.nombre}</strong> -{" "}
                            {mascota.nombreEspecie} ({mascota.nombreRaza})
                          </span>
                        </label>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {mascotasSeleccionadas.length} mascota(s) seleccionada(s)
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Si no tiene mascotas registradas */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        <PawPrint className="w-4 h-4 inline mr-1" />
                        Tipo de Mascota *
                      </label>
                      <select
                        value={formData.especieID}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            especieID: parseInt(e.target.value),
                          })
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        title="Especie de la mascota"
                        aria-label="Especie de la mascota"
                        required
                      >
                        <option value={0} disabled>
                          Selecciona la especie
                        </option>
                        <option value={3}>Perro</option>
                        <option value={4}>Gato</option>
                        <option value={5}>Aves</option>
                        <option value={6}>Mamíferos</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        <Users className="w-4 h-4 inline mr-1" />
                        Número de Mascotas *
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="5"
                        title="Número de mascotas"
                        aria-label="Número de mascotas"
                        value={formData.nMascotas}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            nMascotas: parseInt(e.target.value),
                          })
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                  </>
                )}

                {/* Fecha y hora */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <Calendar className="w-4 h-4 inline mr-1" />
                      Fecha *
                    </label>
                    <input
                      type="date"
                      min={fechaMinima}
                      title="Fecha de la cita"
                      aria-label="Fecha de la cita"
                      value={formData.fecha}
                      onChange={(e) => {
                        setFormData({ ...formData, fecha: e.target.value });
                        setDisponibilidad(null);
                      }}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <Clock className="w-4 h-4 inline mr-1" />
                      Hora *
                    </label>
                    {!formData.fecha ? (
                      <div className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 text-sm">
                        Primero selecciona una fecha
                      </div>
                    ) : cargandoHorarios ? (
                      <div className="flex items-center justify-center py-2">
                        <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                        <span className="ml-2 text-sm text-gray-600">
                          Cargando horarios...
                        </span>
                      </div>
                    ) : horarios.length === 0 ? (
                      <div className="w-full px-4 py-2 border border-red-300 rounded-lg bg-red-50 text-red-700 text-sm">
                        No hay horarios disponibles para esta fecha
                      </div>
                    ) : (
                      <select
                        value={formData.hora}
                        onChange={(e) => {
                          setFormData({ ...formData, hora: e.target.value });
                        }}
                        title="Hora de la cita"
                        aria-label="Hora de la cita"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                      >
                        <option value="">Selecciona una hora</option>
                        {horarios
                          .filter((h) => h.disponible)
                          .map((horario) => (
                            <option key={horario.hora} value={horario.hora}>
                              {horario.hora} ({2 - horario.citasEnHorario}{" "}
                              espacios disponibles)
                            </option>
                          ))}
                      </select>
                    )}
                    {horarios.length > 0 &&
                      horarios.every((h) => !h.disponible) && (
                        <p className="text-xs text-red-600 mt-1">
                          No hay horarios disponibles para esta fecha. Intenta
                          con otra fecha.
                        </p>
                      )}
                  </div>
                </div>

                {/* Resultado de disponibilidad - se valida automáticamente */}
                {validando && (
                  <div className="flex items-center justify-center gap-2 p-3 bg-gray-50 rounded-lg">
                    <div className="w-4 h-4 border-2 border-gray-600 border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-sm text-gray-600">
                      Validando disponibilidad...
                    </span>
                  </div>
                )}

                {disponibilidad && (
                  <div
                    className={`p-4 rounded-lg flex items-start gap-3 ${
                      disponibilidad.disponible
                        ? "bg-green-50 border border-green-200 text-green-800"
                        : "bg-red-50 border border-red-200 text-red-800"
                    }`}
                  >
                    {disponibilidad.disponible ? (
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    )}
                    <p className="text-sm font-medium">
                      {disponibilidad.mensaje}
                    </p>
                  </div>
                )}
              </form>
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-3 p-6 border-t bg-gray-50">
              <button
                type="button"
                onClick={handleClose}
                className="px-6 py-2.5 text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg font-medium transition-colors"
                disabled={enviando}
              >
                Cancelar
              </button>
              <button
                type="submit"
                onClick={handleSubmit}
                disabled={enviando || !disponibilidad?.disponible}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {enviando ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Agendando...
                  </>
                ) : (
                  <>
                    <Calendar className="w-4 h-4" />
                    Confirmar Cita
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ModalAgendarCita;
