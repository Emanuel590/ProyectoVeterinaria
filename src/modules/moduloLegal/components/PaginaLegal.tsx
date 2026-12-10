import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { CLINICA } from "../datosClinica";

export const Seccion = ({ titulo, children }: { titulo: string; children: ReactNode }) => (
  <section className="mb-8">
    <h2 className="text-lg font-semibold text-[#30618C] mb-3">{titulo}</h2>
    <div className="space-y-3 text-[15px] leading-relaxed text-gray-700">{children}</div>
  </section>
);

interface PaginaLegalProps {
  titulo: string;
  intro: string;
  children: ReactNode;
}

const PaginaLegal = ({ titulo, intro, children }: PaginaLegalProps) => (
  <div className="min-h-screen bg-linear-to-br from-[#30618C] to-blue-300 py-10 px-4">
    <article className="mx-auto max-w-3xl bg-white rounded-2xl shadow-xl p-6 sm:p-10">
      <button
        type="button"
        onClick={() => (window.history.length > 1 ? window.history.back() : window.location.assign("/"))}
        className="inline-flex items-center gap-2 text-sm text-[#30618C] hover:underline mb-6"
      >
        <ArrowLeft size={16} /> Volver
      </button>

      <header className="mb-8 border-b border-gray-200 pb-6">
        <p className="text-sm font-medium text-[#73B2D9]">{CLINICA.nombre}</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#263238] mt-1">{titulo}</h1>
        <p className="text-gray-500 text-sm mt-2">Última actualización: {CLINICA.actualizado}</p>
        <p className="text-gray-700 mt-4 leading-relaxed">{intro}</p>
      </header>

      {children}

      <footer className="mt-10 pt-6 border-t border-gray-200 text-sm text-gray-500 flex flex-wrap gap-x-6 gap-y-2">
        <Link to="/terminos" className="hover:text-[#30618C] hover:underline">Términos y condiciones</Link>
        <Link to="/cookies" className="hover:text-[#30618C] hover:underline">Política de cookies</Link>
        <span>{CLINICA.ubicacion} · Tel. y WhatsApp {CLINICA.whatsapp}</span>
      </footer>
    </article>
  </div>
);

export default PaginaLegal;
