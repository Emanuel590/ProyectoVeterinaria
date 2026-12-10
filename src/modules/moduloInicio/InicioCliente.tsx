import { Link } from "react-router-dom";
import { HORARIO_LINEAS } from "../../global/utils/horarioClinica";
import {
    PawPrint,
    Stethoscope,
    HeartPulse,
    CalendarHeart,
    PhoneCall,
    Clock,
    MapPin,
} from "lucide-react";

const InicioCliente = () => {
    return (
        <main className="bg-[#F5F7FB] min-h-screen pt-4 pb-12">
            {/* HERO */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 grid gap-10 lg:grid-cols-2 items-center">
                {/* Texto */}
                <div className="space-y-6">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase text-[#30618C] bg-[#E3EFFB] px-3 py-1 rounded-full">
                        <PawPrint size={16} />
                        Veterinaria Villalobos
                    </span>

                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#123553] leading-tight">
                        Cuidamos a tus mascotas{" "}
                        <span className="text-[#3E7FB0]">como parte de tu familia</span>
                    </h1>

                    <p className="text-sm sm:text-base text-[#4C5A6D] max-w-xl">
                        En Veterinaria Villalobos ofrecemos atención integral para perros y
                        gatos: medicina preventiva, cirugías, campañas de castración y
                        seguimiento cercano para que siempre estén sanos y felices.
                    </p>

                    {/* Botones */}
                    <div className="flex flex-wrap gap-3">
                        <Link
                            to="/agendar-citas"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3E7FB0] text-white text-sm font-medium shadow-md hover:shadow-lg hover:bg-[#356e97] transition-all"
                        >
                            <CalendarHeart size={18} />
                            Agendar cita
                        </Link>

                        <Link
                            to="/campanas-castracion"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#3E7FB0] border border-[#C7D8EE] text-sm font-medium shadow-sm hover:bg-[#E9F2FF] transition-all"
                        >
                            <HeartPulse size={18} />
                            Campañas de castración
                        </Link>
                    </div>

                    {/* Info rápida */}
                    <div className="grid gap-4 sm:grid-cols-3 text-xs sm:text-sm text-[#354258] mt-4">
                        <div className="flex items-start gap-2">
                            <Clock size={18} className="mt-0.5 text-[#3E7FB0]" />
                            <div>
                                <p className="font-semibold">Horario</p>
                                {HORARIO_LINEAS.map((linea) => <p key={linea}>{linea}</p>)}
                            </div>
                        </div>
                        <div className="flex items-start gap-2">
                            <MapPin size={18} className="mt-0.5 text-[#3E7FB0]" />
                            <div>
                                <p className="font-semibold">Ubicación</p>
                                <p>San José, Costa Rica</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-2">
                            <PhoneCall size={18} className="mt-0.5 text-[#3E7FB0]" />
                            <div>
                                <p className="font-semibold">Contáctanos</p>
                                <p>+506 2286 6263</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Imagen */}
                <div className="relative w-full max-w-[460px] mx-auto lg:mr-0">
                    <div className="absolute -inset-4 bg-[#3E7FB0]/10 rounded-3xl blur-3xl -z-10" />
                    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-[#D5E2F5]">
                        <img
                            src="/images/img1.png"
                            alt="Veterinario atendiendo a una mascota"
                            className="w-full aspect-[4/5] object-cover object-[center_25%]"
                        />
                        <div className="px-5 py-4 flex items-center justify-between text-xs sm:text-sm text-[#354258]">
                            <div>
                                <p className="font-semibold">Equipo profesional</p>
                                <p>Veterinarios con experiencia y trato humano.</p>
                            </div>
                            <PawPrint className="text-[#3E7FB0]" />
                        </div>
                    </div>
                </div>
            </section>

            {/* SERVICIOS PRINCIPALES */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-semibold text-[#123553]">
                            Nuestros servicios
                        </h2>
                        <p className="text-sm text-[#4C5A6D] mt-1 max-w-xl">
                            Todo lo que tu mascota necesita en un solo lugar, con seguimiento
                            personalizado y registro clínico completo.
                        </p>
                    </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    <article className="bg-white rounded-2xl border border-[#D5E2F5] shadow-sm p-5 flex flex-col gap-3">
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-[#E3EFFB]">
                            <Stethoscope className="text-[#3E7FB0]" size={20} />
                        </div>
                        <h3 className="font-semibold text-[#123553] text-sm sm:text-base">
                            Consultas generales y de control
                        </h3>
                        <p className="text-xs sm:text-sm text-[#4C5A6D]">
                            Revisión completa, vacunación, desparasitación y seguimiento de
                            enfermedades crónicas.
                        </p>
                    </article>

                    <article className="bg-white rounded-2xl border border-[#D5E2F5] shadow-sm p-5 flex flex-col gap-3">
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-[#E3EFFB]">
                            <HeartPulse className="text-[#3E7FB0]" size={20} />
                        </div>
                        <h3 className="font-semibold text-[#123553] text-sm sm:text-base">
                            Cirugía y castración
                        </h3>
                        <p className="text-xs sm:text-sm text-[#4C5A6D]">
                            Procedimientos con monitoreo, protocolos de seguridad y
                            recuperación acompañada.
                        </p>
                    </article>

                    <article className="bg-white rounded-2xl border border-[#D5E2F5] shadow-sm p-5 flex flex-col gap-3">
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-[#E3EFFB]">
                            <PawPrint className="text-[#3E7FB0]" size={20} />
                        </div>
                        <h3 className="font-semibold text-[#123553] text-sm sm:text-base">
                            Estética y bienestar
                        </h3>
                        <p className="text-xs sm:text-sm text-[#4C5A6D]">
                            Baños medicados, corte de uñas, limpieza de oídos y recomendaciones
                            de cuidado en casa.
                        </p>
                    </article>
                </div>
            </section>

            {/* POR QUÉ ELEGIRNOS */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
                <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] items-center">
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-semibold text-[#123553] mb-3">
                            ¿Por qué elegir Veterinaria Villalobos?
                        </h2>
                        <p className="text-sm sm:text-base text-[#4C5A6D] mb-5 max-w-xl">
                            Sabemos que tu mascota es parte de tu familia. Por eso, combinamos
                            experiencia, tecnología y empatía para ofrecerte una atención
                            cercana y confiable.
                        </p>

                        <ul className="space-y-3 text-sm text-[#354258]">
                            <li className="flex gap-2">
                                <span className="mt-1 h-2 w-2 rounded-full bg-[#3E7FB0]" />
                                <span>
                                    Historias clínicas digitales para dar seguimiento a cada
                                    consulta.
                                </span>
                            </li>
                            <li className="flex gap-2">
                                <span className="mt-1 h-2 w-2 rounded-full bg-[#3E7FB0]" />
                                <span>
                                    Comunicación clara: explicamos diagnósticos y tratamientos en
                                    lenguaje sencillo.
                                </span>
                            </li>
                            <li className="flex gap-2">
                                <span className="mt-1 h-2 w-2 rounded-full bg-[#3E7FB0]" />
                                <span>
                                    Enfoque preventivo: buscamos mantener a tu mascota sana antes
                                    de que enferme.
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* Imagen secundaria */}
                    <div className="bg-white rounded-3xl shadow-lg border border-[#D5E2F5] overflow-hidden">
                        <img
                            src="/images/mascotas.png"
                            alt="Mascotas felices en la veterinaria"
                            className="w-full aspect-[16/10] lg:aspect-[5/4] object-cover object-[center_10%]"
                        />
                        <div className="px-4 py-3 text-xs sm:text-sm text-[#354258]">
                            Más que una clínica, somos aliados en el bienestar de tus
                            mascotas.
                        </div>
                    </div>
                </div>
            </section>

            {/* LLAMADO FINAL */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
                <div className="bg-[#30618C] text-[#F1F7FE] rounded-3xl px-6 py-8 sm:px-10 sm:py-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl">
                    <div>
                        <h2 className="text-xl sm:text-2xl font-semibold mb-1">
                            ¿Listo para agendar la próxima cita?
                        </h2>
                        <p className="text-sm sm:text-base text-[#DDE8F8] max-w-xl">
                            Reserva en línea en pocos pasos y nosotros nos encargamos del
                            resto. Tu mascota merece la mejor atención.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Link
                            to="/agendar-citas"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#30618C] text-sm font-semibold shadow-md hover:bg-[#EAF2FF] transition-all"
                        >
                            <CalendarHeart size={18} />
                            Agendar ahora
                        </Link>
                        <Link
                            to="/login"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#D5E2F5] text-[#F1F7FE] text-sm font-medium hover:bg-[#3E7FB0] transition-all"
                        >
                            Iniciar sesión
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default InicioCliente;
