// src/modules/cliente/AgendarCitas.tsx
import { type FormEvent, useState, useEffect } from "react";
import {
  CalendarClock,
  PawPrint,
  AlertCircle,
  MapPin,
  Clock,
} from "lucide-react";
import { serviciosService, type Servicio, type HorarioDisponible } from "../../services/servicios.service";
import { toast } from "react-toastify";

const AgendarCitas = () => {
  const [estado, setEstado] = useState<"idle" | "success" | "error">("idle");
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [horarios, setHorarios] = useState<HorarioDisponible[]>([]);
  const [fechaSeleccionada, setFechaSeleccionada] = useState<string>("");
  const [loadingServicios, setLoadingServicios] = useState(true);
  const [loadingHorarios, setLoadingHorarios] = useState(false);

  // Cargar servicios al montar el componente
  useEffect(() => {
    const cargarServicios = async () => {
      try {
        setLoadingServicios(true);
        const data = await serviciosService.obtenerServiciosActivos();
        setServicios(data);
      } catch (error) {
        console.error('Error al cargar servicios:', error);
        toast.error('Error al cargar los servicios');
      } finally {
        setLoadingServicios(false);
      }
    };
    cargarServicios();
  }, []);

  // Cargar horarios cuando se selecciona una fecha
  useEffect(() => {
    if (fechaSeleccionada) {
      const cargarHorarios = async () => {
        try {
          setLoadingHorarios(true);
          const data = await serviciosService.obtenerHorariosDisponiblesPorFecha(fechaSeleccionada);
          setHorarios(data);
        } catch (error) {
          console.error('Error al cargar horarios:', error);
          toast.error('Error al cargar horarios disponibles');
        } finally {
          setLoadingHorarios(false);
        }
      };
      cargarHorarios();
    } else {
      setHorarios([]);
    }
  }, [fechaSeleccionada]);

  const handleFechaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFechaSeleccionada(e.target.value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const data = Object.fromEntries(new FormData(e.currentTarget));
      console.log("Datos cita:", data);
      setEstado("success");
      e.currentTarget.reset();
    } catch (error) {
      console.error(error);
      setEstado("error");
    }
  };

  return (
    <main className="bg-[#F5F7FB] min-h-screen pt-6 pb-12">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título */}
        <header className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase text-[#30618C] bg-[#E3EFFB] px-3 py-1 rounded-full">
            <CalendarClock size={16} />
            Agendar cita
          </div>

          <h1 className="mt-4 text-3xl sm:text-4xl font-semibold text-[#123553]">
            Agenda la cita de tu mascota
          </h1>

          <p className="mt-2 text-sm sm:text-base text-[#4C5A6D]">
            Completá los datos de la cita y la fecha que te gustaría. La
            veterinaria revisará la disponibilidad y te confirmará el horario.
          </p>
        </header>

        {/* Layout principal */}
        <div className="grid gap-8 lg:grid-cols-[1.35fr,1fr] items-start">
          {/* Formulario */}
          <section className="bg-white rounded-3xl shadow-md border border-[#D5E2F5] px-5 sm:px-7 py-6 sm:py-7">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-sm font-semibold text-[#123553] flex items-center gap-2">
                  <PawPrint size={18} className="text-[#3E7FB0]" />
                  Detalles de la cita
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Servicio */}
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-xs font-medium text-[#4C5A6D]">
                      Servicio
                    </label>
                    {loadingServicios ? (
                      <div className="text-xs text-[#4C5A6D] py-2">Cargando servicios...</div>
                    ) : servicios.length === 0 ? (
                      <div className="text-xs text-red-600 py-2">No hay servicios disponibles</div>
                    ) : (
                      <select
                        name="servicio"
                        defaultValue=""
                        required
                        className="w-full rounded-xl border border-[#CED9EC] bg-[#F8FAFF] px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] focus:border-[#3E7FB0]"
                      >
                        <option value="" disabled>
                          Seleccioná un servicio
                        </option>
                        {servicios.map((s) => (
                          <option key={s.servicioID} value={s.nombre}>
                            {s.nombre}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>

                  {/* Tipo de mascota */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#4C5A6D]">
                      Tipo de mascota
                    </label>
                    <select
                      name="tipoMascota"
                      defaultValue=""
                      required
                      className="w-full rounded-xl border border-[#CED9EC] bg-[#F8FAFF] px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] focus:border-[#3E7FB0]"
                    >
                      <option value="" disabled>
                        Seleccioná una opción
                      </option>
                      <option>Perro</option>
                      <option>Gato</option>
                      <option>Otro</option>
                    </select>
                  </div>

                  {/* Cantidad de mascotas */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#4C5A6D]">
                      Cantidad de mascotas
                    </label>
                    <input
                      name="cantidadMascotas"
                      type="number"
                      min={1}
                      required
                      className="w-full rounded-xl border border-[#CED9EC] bg-[#F8FAFF] px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] focus:border-[#3E7FB0]"
                      placeholder="Ej: 1"
                    />
                  </div>

                  {/* Fecha de la cita */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#4C5A6D]">
                      Fecha de la cita
                    </label>
                    <input
                      name="fechaCita"
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      value={fechaSeleccionada}
                      onChange={handleFechaChange}
                      required
                      className="w-full rounded-xl border border-[#CED9EC] bg-[#F8FAFF] px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] focus:border-[#3E7FB0]"
                    />
                  </div>

                  {/* Hora de la cita */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#4C5A6D]">
                      Hora de la cita
                    </label>
                    {!fechaSeleccionada ? (
                      <div className="w-full rounded-xl border border-[#CED9EC] bg-gray-50 px-3 py-2 text-xs text-gray-400">
                        Primero seleccioná una fecha
                      </div>
                    ) : loadingHorarios ? (
                      <div className="text-xs text-[#4C5A6D] py-2">Cargando horarios...</div>
                    ) : horarios.filter(h => h.disponible).length === 0 ? (
                      <div className="text-xs text-red-600 py-2">No hay horarios disponibles para esta fecha</div>
                    ) : (
                      <select
                        name="horaCita"
                        defaultValue=""
                        required
                        disabled={!fechaSeleccionada}
                        className="w-full rounded-xl border border-[#CED9EC] bg-[#F8FAFF] px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] focus:border-[#3E7FB0] disabled:bg-gray-50 disabled:cursor-not-allowed"
                      >
                        <option value="" disabled>
                          Seleccioná una hora
                        </option>
                        {horarios
                          .filter(h => h.disponible)
                          .map((horario) => (
                            <option key={horario.hora} value={horario.hora}>
                              {horario.hora} ({2 - horario.citasEnHorario} espacios disponibles)
                            </option>
                          ))}
                      </select>
                    )}
                  </div>
                </div>
              </div>

              {/* Mensajes de estado */}
              {estado === "success" && (
                <div className="flex items-start gap-2 text-xs text-[#1B6E3F] bg-[#E0F5EA] border border-[#B5E2C8] rounded-xl px-3 py-2">
                  <span className="mt-0.5">✔</span>
                  <p>
                    ¡Solicitud enviada! La veterinaria te contactará para
                    confirmar la hora exacta de la cita.
                  </p>
                </div>
              )}
              {estado === "error" && (
                <div className="flex items-start gap-2 text-xs text-[#8B1B1B] bg-[#FCEAEA] border border-[#F1C3C3] rounded-xl px-3 py-2">
                  <AlertCircle size={14} className="mt-0.5" />
                  <p>Ocurrió un error al enviar la solicitud. Intentalo de nuevo.</p>
                </div>
              )}

              {/* Botón */}
              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3E7FB0] text-white text-sm font-medium shadow-md hover:bg-[#356e97] hover:shadow-lg transition-all"
                >
                  <CalendarClock size={18} />
                  Enviar solicitud
                </button>
              </div>
            </form>
          </section>


        </div>
      </section>
    </main>
  );
};

export default AgendarCitas;
