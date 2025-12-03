import { CalendarHeart, MapPin, Info, PawPrint, CheckCircle2, PhoneCall } from "lucide-react";

const CampanasCastracion = () => {
  return (
    <main className="bg-[#F5F7FB] min-h-screen pt-6 pb-14">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HERO / INTRO */}
        <div className="grid gap-8 lg:grid-cols-[1.4fr,1fr] items-start">
          {/* Texto principal */}
          <div className="space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase text-[#30618C] bg-[#E3EFFB] px-3 py-1 rounded-full">
              <PawPrint size={16} />
              Campañas de castración
            </span>

            <h1 className="text-3xl sm:text-4xl font-semibold text-[#123553] leading-tight">
              Castración responsable para una vida{" "}
              <span className="text-[#3E7FB0]">más sana y tranquila</span>
            </h1>

            <p className="text-sm sm:text-base text-[#4C5A6D] max-w-xl">
              En Veterinaria Villalobos organizamos campañas de castración con
              tarifas especiales para facilitar el acceso a este procedimiento
              preventivo. Nuestro objetivo es mejorar la calidad de vida de las
              mascotas y ayudar a controlar la sobrepoblación animal.
            </p>

            {/* Bloque info rápida */}
            <div className="grid gap-4 sm:grid-cols-3 text-xs sm:text-sm text-[#354258] mt-3">
              <div className="flex items-start gap-2">
                <CalendarHeart size={18} className="mt-0.5 text-[#3E7FB0]" />
                <div>
                  <p className="font-semibold">Frecuencia</p>
                  <p>Campañas mensuales y jornadas especiales en el año.</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={18} className="mt-0.5 text-[#3E7FB0]" />
                <div>
                  <p className="font-semibold">Lugar</p>
                  <p>Clínica Villalobos y puntos aliados de la comunidad.</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Info size={18} className="mt-0.5 text-[#3E7FB0]" />
                <div>
                  <p className="font-semibold">Modalidad</p>
                  <p>Cupos limitados, con cita previa y requisitos básicos.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tarjeta lateral de aviso */}
          <aside className="bg-white rounded-3xl border border-[#D5E2F5] shadow-md p-5 sm:p-6">
            <h2 className="text-base sm:text-lg font-semibold text-[#123553] mb-2 flex items-center gap-2">
              <CalendarHeart size={18} className="text-[#3E7FB0]" />
              Próximas campañas
            </h2>

            <p className="text-xs sm:text-sm text-[#4C5A6D] mb-4">
              Por el momento este módulo es solo informativo. Muy pronto
              habilitaremos el agendamiento en línea para reservar un espacio en
              nuestras campañas de castración.
            </p>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="rounded-2xl border border-[#E0E9F7] bg-[#F8FAFF] px-4 py-3">
                <p className="font-semibold text-[#123553]">
                  Jornada general (perros y gatos)
                </p>
                <p className="text-[#4C5A6D]">
                  Fecha tentativa: Último sábado de cada mes.
                </p>
                <p className="text-[#4C5A6D]">
                  Lugar: Clínica Veterinaria Villalobos.
                </p>
              </div>
              <div className="rounded-2xl border border-[#E0E9F7] bg-[#F8FAFF] px-4 py-3">
                <p className="font-semibold text-[#123553]">
                  Campaña comunitaria
                </p>
                <p className="text-[#4C5A6D]">
                  En coordinación con asociaciones y rescatistas locales.
                </p>
                <p className="text-[#4C5A6D]">
                  Publicaremos fechas y lugares en nuestras redes sociales.
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2 text-xs sm:text-sm text-[#354258]">
              <PhoneCall size={18} className="mt-0.5 text-[#3E7FB0]" />
              <div>
                <p className="font-semibold">¿Dudas o quieres más información?</p>
                <p>Llámanos o escríbenos por WhatsApp para orientarte.</p>
              </div>
            </div>
          </aside>
        </div>

        {/* BENEFICIOS DE LA CASTRACIÓN */}
        <section className="mt-12">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#123553] mb-3">
            Beneficios de la castración
          </h2>
          <p className="text-sm sm:text-base text-[#4C5A6D] max-w-3xl mb-6">
            La castración no solo ayuda a controlar la sobrepoblación de perros
            y gatos, también reduce riesgos de ciertas enfermedades y mejora la
            convivencia en el hogar.
          </p>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white rounded-2xl border border-[#D5E2F5] shadow-sm p-5 flex flex-col gap-3">
              <CheckCircle2 className="text-[#3E7FB0]" size={22} />
              <h3 className="font-semibold text-[#123553] text-sm sm:text-base">
                Salud preventiva
              </h3>
              <p className="text-xs sm:text-sm text-[#4C5A6D]">
                Disminuye el riesgo de tumores mamarios, infecciones uterinas y
                problemas de próstata, entre otros.
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-[#D5E2F5] shadow-sm p-5 flex flex-col gap-3">
              <CheckCircle2 className="text-[#3E7FB0]" size={22} />
              <h3 className="font-semibold text-[#123553] text-sm sm:text-base">
                Mejores comportamientos
              </h3>
              <p className="text-xs sm:text-sm text-[#4C5A6D]">
                Puede reducir marcaje de orina, peleas, escapes y conductas de
                celo que generan estrés.
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-[#D5E2F5] shadow-sm p-5 flex flex-col gap-3">
              <CheckCircle2 className="text-[#3E7FB0]" size={22} />
              <h3 className="font-semibold text-[#123553] text-sm sm:text-base">
                Impacto en la comunidad
              </h3>
              <p className="text-xs sm:text-sm text-[#4C5A6D]">
                Menos animales abandonados y más control sobre poblaciones
                callejeras gracias a campañas constantes.
              </p>
            </div>
          </div>
        </section>

        {/* REQUISITOS Y RECOMENDACIONES */}
        <section className="mt-12 grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-[#123553] mb-3">
              Requisitos generales para participar
            </h2>
            <ul className="space-y-3 text-sm text-[#354258]">
              <li className="flex gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#3E7FB0]" />
                <span>
                  Mascotas sanas, sin signos de enfermedad aguda el día de la
                  cirugía.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#3E7FB0]" />
                <span>
                  Ayuno de comida (8–12 horas) y agua según indicación del
                  veterinario.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#3E7FB0]" />
                <span>
                  Traslado seguro: correa y bozal si es necesario, kennel o
                  transportadora para gatos.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#3E7FB0]" />
                <span>
                  Persona mayor de edad responsable para recibir las indicaciones
                  postoperatorias.
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl border border-[#D5E2F5] shadow-sm p-5 sm:p-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#123553] mb-3">
              ¿Qué puedes esperar el día de la campaña?
            </h2>
            <ol className="list-decimal list-inside space-y-2 text-sm text-[#354258]">
              <li>Recepción y revisión rápida de tu mascota.</li>
              <li>Firma de consentimiento informado y explicación del proceso.</li>
              <li>Procedimiento quirúrgico en quirófano bajo anestesia.</li>
              <li>
                Tiempo de recuperación en la clínica y entrega con indicaciones
                claras de cuidado en casa.
              </li>
            </ol>
            <p className="mt-4 text-xs sm:text-sm text-[#4C5A6D]">
              Si tienes dudas específicas sobre el caso de tu mascota, puedes
              solicitar antes una consulta general para que el veterinario valore
              si es apta para la campaña.
            </p>
          </div>
        </section>
      </section>
    </main>
  );
};

export default CampanasCastracion;
