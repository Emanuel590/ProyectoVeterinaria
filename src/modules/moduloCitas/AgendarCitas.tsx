// src/modules/cliente/AgendarCitas.tsx
import { type FormEvent, useState } from "react";
import {
  CalendarClock,
  PawPrint,
  AlertCircle,
  MapPin,
  Clock,
} from "lucide-react";

const servicios = [
  "Consulta general",
  "Control / Seguimiento",
  "Vacunación",
  "Cirugía / Castración",
  "Estética y baño",
  "Otro",
];

const AgendarCitas = () => {
  const [estado, setEstado] = useState<"idle" | "success" | "error">("idle");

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
                        <option key={s}>{s}</option>
                      ))}
                    </select>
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
                  <div className="space-y-1.5 sm:col-span-2 sm:max-w-xs">
                    <label className="text-xs font-medium text-[#4C5A6D]">
                      Fecha de la cita
                    </label>
                    <input
                      name="fechaCita"
                      type="date"
                      required
                      className="w-full rounded-xl border border-[#CED9EC] bg-[#F8FAFF] px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] focus:border-[#3E7FB0]"
                    />
                  </div>

                  {/* Descripción */}
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-xs font-medium text-[#4C5A6D]">
                      Descripción de la cita
                    </label>
                    <textarea
                      name="descripcionCita"
                      rows={4}
                      required
                      className="w-full rounded-xl border border-[#CED9EC] bg-[#F8FAFF] px-3 py-2 text-sm outline-none resize-none focus:ring-2 focus:ring-[#3E7FB0] focus:border-[#3E7FB0]"
                      placeholder="Contanos el motivo de la cita, síntomas, historial reciente, etc."
                    />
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
