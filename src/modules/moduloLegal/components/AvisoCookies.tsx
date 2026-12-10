import { useState } from "react";
import { Link } from "react-router-dom";
import { Cookie } from "lucide-react";

// El sitio solo usa cookies necesarias (sesión), así que el aviso es informativo:
// basta con avisar y recordar que la persona ya lo vio.
const CLAVE = "aviso-cookies";

const yaLoVio = () => {
  try {
    return localStorage.getItem(CLAVE) === "visto";
  } catch {
    return false;
  }
};

const AvisoCookies = () => {
  const [visible, setVisible] = useState(() => !yaLoVio());

  if (!visible) return null;

  const cerrar = () => {
    try {
      localStorage.setItem(CLAVE, "visto");
    } catch {
      /* sin almacenamiento (modo privado): solo se oculta en esta visita */
    }
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed bottom-4 left-4 right-24 sm:right-auto sm:max-w-md z-40 bg-white rounded-2xl shadow-2xl border border-gray-200 p-4"
    >
      <div className="flex gap-3">
        <Cookie className="shrink-0 text-[#30618C] mt-0.5" size={22} aria-hidden="true" />
        <div className="text-sm text-gray-700">
          <p>
            Usamos solo las cookies necesarias para que puedas iniciar sesión. No usamos cookies de publicidad ni de seguimiento.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button type="button" onClick={cerrar} className="btn btn-sm bg-[#30618C] hover:bg-[#264e72] text-white border-none">
              Entendido
            </button>
            <Link to="/cookies" className="text-[#30618C] underline">
              Ver política de cookies
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvisoCookies;
