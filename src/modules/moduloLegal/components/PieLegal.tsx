import { Link } from "react-router-dom";
import { CLINICA } from "../datosClinica";

const PieLegal = () => (
  <footer className="border-t border-gray-200 bg-white">
    <div className="mx-auto max-w-6xl px-4 py-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-sm text-gray-500">
      <p>© {new Date().getFullYear()} {CLINICA.nombre} · {CLINICA.ubicacion}</p>
      <nav aria-label="Enlaces legales" className="flex flex-wrap gap-x-6 gap-y-2">
        <Link to="/terminos" className="hover:text-[#30618C] hover:underline">Términos y condiciones</Link>
        <Link to="/cookies" className="hover:text-[#30618C] hover:underline">Política de cookies</Link>
      </nav>
    </div>
  </footer>
);

export default PieLegal;
