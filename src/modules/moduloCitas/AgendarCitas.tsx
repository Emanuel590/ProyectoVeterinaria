import { AlertCircle, CalendarClock, PawPrint } from "lucide-react";
import type { EspeciesResponse } from "../moduloEspecies/types/EspeciesType";
import { useEffect, useState } from "react";
import { useFetch } from "../../global/hooks/useFetch";
import { toast } from "react-toastify";
import { serviciosService } from "../../services/servicios.service";
import type { Servicio } from "../moduloMascotas/services/servicios.service";
import type { CitasRequest } from "./types/citasInfo";
import { AgregarCitas } from "./services/citas.service";
import { useAuth } from "../moduloLogin/components/AuthContext";
import type { EstadosPendientesCitas } from "./types/citasInfo";
import type { MascotaAPIResponse } from "../moduloMascotas/services/mascotas.service";
import { HORARIO_CORTO, HORARIO_TEXTO, estaEnHorario, horasDelDia } from "../../global/utils/horarioClinica";

const AgendarCitas = () => {
  const { usuario } = useAuth();

  const [estado, setEstado] = useState<"idle" | "success" | "error">("idle");
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [loadingServicios, setLoadingServicios] = useState(true);
  const [TipoMascota, setTipoMascota] = useState<EspeciesResponse[]>([]);
  const [citasOcupadas, setCitasOcupadas] = useState<string[]>([]);
  const [mascotas, setMascotas] = useState<MascotaAPIResponse[]>([]);
  const [loadingMascotas, setLoadingMascotas] = useState(true);

  const { data: dataEspecies } = useFetch<EspeciesResponse[]>('Especies');
  const { data: dataCitasPendientes } = useFetch<EstadosPendientesCitas[]>('Citas/CitasPendientes');

  const [form, setForm] = useState<CitasRequest>({
    tipo: 0,
    mascotaID: '',
    fecha: '',
    userID: usuario?.userID ?? "",
    servicioID: 0,
    estadoID: 3,
  });

  useEffect(() => { if (dataEspecies) setTipoMascota(dataEspecies); }, [dataEspecies]);

  useEffect(() => {
    if (!dataCitasPendientes) return;
    setCitasOcupadas(dataCitasPendientes.map(c => c.fecha.slice(0, 16)));
  }, [dataCitasPendientes]);

  useEffect(() => {
    const cargarServicios = async () => {
      try {
        setLoadingServicios(true);
        const data = await serviciosService.obtenerServiciosActivos();
        setServicios(data ?? []);
      } catch {
        toast.error('Error al cargar los servicios');
      } finally {
        setLoadingServicios(false);
      }
    };
    cargarServicios();
  }, []);

  // Cargar mascotas del usuario autenticado
  useEffect(() => {
    if (!usuario?.userID) return;
    setLoadingMascotas(true);
    fetch(`${import.meta.env.VITE_API_URL}/Mascotas/usuario/${usuario.userID}`)
      .then(r => r.json())
      .then((data: MascotaAPIResponse[]) => setMascotas(data))
      .catch(() => { toast.error('Error al cargar las mascotas'); setMascotas([]); })
      .finally(() => setLoadingMascotas(false));
  }, [usuario?.userID]);

  const generarSlots = (fechaBase: string) => {
    if (!fechaBase) return [];
    const slots = [];
    for (const hora of horasDelDia(fechaBase)) {
      const [hStr, mStr] = hora.split(":");
      const value = `${fechaBase}T${hStr}:${mStr}`;
      slots.push({ value, label: `${hStr}:${mStr}`, ocupado: citasOcupadas.includes(value) });
    }
    return slots;
  };

  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === "tipo") {
      // Al cambiar de especie, la mascota elegida deja de valer si es de otra especie
      setForm(prev => {
        const esOtro = TipoMascota.find(e => e.especieID === Number(value))?.nombre === "Otro";
        const sigueValida = esOtro || mascotas.some(m => m.mascotaID === prev.mascotaID && m.especieID === Number(value));
        return { ...prev, tipo: Number(value), mascotaID: sigueValida ? prev.mascotaID : "" };
      });
      return;
    }
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.mascotaID) { toast.warning("Seleccioná una mascota."); return; }
    if (!estaEnHorario(form.fecha)) { toast.warning(`Fuera del horario de atención. ${HORARIO_TEXTO}`); return; }
    if (citasOcupadas.includes(form.fecha)) { toast.warning("Ese horario ya está ocupado, elegí otro."); return; }

    try {
      // La cita guarda la especie real de la mascota (también si se eligió desde "Otro")
      const especieReal = mascotas.find(m => m.mascotaID === form.mascotaID)?.especieID ?? form.tipo;
      await AgregarCitas({ ...form, tipo: especieReal, fecha: `${form.fecha}:00` });
      toast.success("¡Solicitud enviada con éxito!");
      setEstado("success");
      limpiarFormulario();
    } catch {
      toast.error("Error al enviar la solicitud");
      setEstado("error");
    }
  };

  const limpiarFormulario = () => {
    setForm({ tipo: 0, mascotaID: '', fecha: '', userID: usuario?.userID ?? "", servicioID: 0, estadoID: 3 });
  };

  const mascotasActivas = mascotas.filter(m => m.estadoID === 1);
  // "Otro" muestra todas las mascotas; el resto de especies, solo las suyas
  const OTRO = TipoMascota.find(e => e.nombre === "Otro")?.especieID ?? -1;
  // Se ofrecen las especies de las que el cliente tiene mascotas activas, más "Otro"
  const especiesConMascotas = [
    ...TipoMascota.filter(e => e.especieID !== OTRO && mascotasActivas.some(m => m.especieID === e.especieID)),
    { especieID: OTRO, nombre: "Otro (ver todas)" },
  ];
  const mascotasDelTipo = Number(form.tipo) === OTRO
    ? mascotasActivas
    : mascotasActivas.filter(m => m.especieID === Number(form.tipo));
  const nombreTipo = Number(form.tipo) === OTRO
    ? "mascota"
    : TipoMascota.find(e => e.especieID === Number(form.tipo))?.nombre?.toLowerCase();

  return (
    <main className="bg-[#F5F7FB] min-h-screen pt-6 pb-12">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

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

        <div className="grid gap-8 lg:grid-cols-[1.35fr,1fr] items-start">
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
                    <label className="text-xs font-medium text-[#4C5A6D]">Servicio</label>
                    {loadingServicios ? (
                      <div className="text-xs text-[#4C5A6D] py-2">Cargando servicios...</div>
                    ) : servicios.length === 0 ? (
                      <div className="text-xs text-red-600 py-2">No hay servicios disponibles</div>
                    ) : (
                      <select
                        name="servicioID"
                        value={form.servicioID}
                        onChange={handleSelect}
                        required
                        className="w-full rounded-xl border border-[#CED9EC] bg-[#F8FAFF] px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] focus:border-[#3E7FB0]"
                      >
                        <option value={0} disabled>Seleccioná un servicio</option>
                        {servicios.map((s) => (
                          <option key={s.servicioID} value={s.servicioID}>{s.nombre}</option>
                        ))}
                      </select>
                    )}
                  </div>

                  {/* Tipo de mascota */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#4C5A6D]">Tipo de mascota</label>
                    <select
                      name="tipo"
                      value={form.tipo}
                      onChange={handleSelect}
                      required
                      className="w-full rounded-xl border border-[#CED9EC] bg-[#F8FAFF] px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] focus:border-[#3E7FB0]"
                    >
                      <option value={0} disabled>Seleccioná una opción</option>
                      {especiesConMascotas.map((e) => (
                        <option key={e.especieID} value={e.especieID}>{e.nombre}</option>
                      ))}
                    </select>
                  </div>

                  {/* Mascota */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#4C5A6D]">Mascota</label>
                    {loadingMascotas ? (
                      <div className="text-xs text-[#4C5A6D] py-2">Cargando mascotas...</div>
                    ) : mascotasActivas.length === 0 ? (
                      <div className="text-xs text-red-600 py-2">No tenés mascotas registradas activas.</div>
                    ) : (
                      <select
                        name="mascotaID"
                        value={form.mascotaID}
                        onChange={handleSelect}
                        required
                        disabled={!form.tipo}
                        className="w-full rounded-xl border border-[#CED9EC] bg-[#F8FAFF] px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] focus:border-[#3E7FB0] disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        <option value="">
                          {form.tipo ? `Seleccioná tu ${nombreTipo ?? "mascota"}` : "Primero elegí el tipo de mascota"}
                        </option>
                        {mascotasDelTipo.map((m) => (
                          <option key={m.mascotaID} value={m.mascotaID}>{m.nombre} · {m.nombreRaza}</option>
                        ))}
                      </select>
                    )}
                  </div>

                  {/* Fecha */}
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-xs font-medium text-[#4C5A6D]">Fecha de la cita</label>
                    <input
                      type="date"
                      min={new Date().toISOString().slice(0, 10)}
                      value={form.fecha ? form.fecha.slice(0, 10) : ""}
                      onChange={(e) => {
                        const fecha = e.target.value;
                        setForm(prev => ({ ...prev, fecha: fecha ? `${fecha}T00:00` : "" }));
                      }}
                      required
                      className="w-full rounded-xl border border-[#CED9EC] bg-[#F8FAFF] px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] focus:border-[#3E7FB0]"
                    />
                  </div>

                  {/* Slots de hora */}
                  {form.fecha && form.fecha.length >= 10 && (
                    <div className="space-y-2 sm:col-span-2">
                      <label className="text-xs font-medium text-[#4C5A6D]">
                        Horario disponible{" "}
                        <span className="text-[#3E7FB0]">({HORARIO_CORTO})</span>
                      </label>
                      {horasDelDia(form.fecha.slice(0, 10)).length === 0 && (
                          <p className="text-xs text-[#B45309]">Ese día la clínica no atiende. Elegí otra fecha.</p>
                      )}
                      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                        {generarSlots(form.fecha.slice(0, 10)).map((slot) => {
                          const seleccionado = form.fecha === slot.value;
                          return (
                            <button
                              key={slot.value}
                              type="button"
                              disabled={slot.ocupado}
                              onClick={() => setForm(prev => ({ ...prev, fecha: slot.value }))}
                              className={`rounded-xl border px-2 py-2 text-xs font-medium transition-all
                                ${slot.ocupado
                                  ? "bg-[#F0F0F0] text-[#AAAAAA] border-[#E0E0E0] cursor-not-allowed line-through"
                                  : seleccionado
                                    ? "bg-[#3E7FB0] text-white border-[#3E7FB0] shadow-md"
                                    : "bg-[#F8FAFF] text-[#4C5A6D] border-[#CED9EC] hover:border-[#3E7FB0] hover:text-[#3E7FB0]"
                                }`}
                            >
                              {slot.label}
                            </button>
                          );
                        })}
                      </div>
                      <p className="text-xs text-[#4C5A6D] flex items-center gap-1.5 mt-1">
                        <span className="inline-block w-3 h-3 rounded bg-[#F0F0F0] border border-[#E0E0E0]" />
                        No disponible
                        <span className="inline-block w-3 h-3 rounded bg-[#3E7FB0] ml-2" />
                        Seleccionado
                      </p>
                    </div>
                  )}

                </div>
              </div>

              {estado === "success" && (
                <div className="flex items-start gap-2 text-xs text-[#1B6E3F] bg-[#E0F5EA] border border-[#B5E2C8] rounded-xl px-3 py-2">
                  <span className="mt-0.5">✔</span>
                  <p>¡Solicitud enviada! La veterinaria te contactará para confirmar la hora exacta de la cita.</p>
                </div>
              )}
              {estado === "error" && (
                <div className="flex items-start gap-2 text-xs text-[#8B1B1B] bg-[#FCEAEA] border border-[#F1C3C3] rounded-xl px-3 py-2">
                  <AlertCircle size={14} className="mt-0.5" />
                  <p>Ocurrió un error al enviar la solicitud. Intentalo de nuevo.</p>
                </div>
              )}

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