import { Link } from "react-router-dom";
import PaginaLegal, { Seccion } from "./components/PaginaLegal";
import { CLINICA } from "./datosClinica";

// Lo que el sitio guarda de verdad en el navegador (revisado en el código: AuthContext y AvisoCookies)
const ALMACENADOS = [
  { nombre: "token", tipo: "Cookie", para: "Mantener tu sesión iniciada de forma segura.", duracion: "60 minutos" },
  { nombre: "usuario", tipo: "Cookie", para: "Recordar tu nombre y tipo de cuenta mientras tienes la sesión abierta.", duracion: "60 minutos" },
  { nombre: "aviso-cookies", tipo: "Almacenamiento local", para: "Recordar que ya viste el aviso de cookies, para no mostrártelo de nuevo.", duracion: "Hasta que lo borres" },
];

const PoliticaCookies = () => (
  <PaginaLegal
    titulo="Política de cookies"
    intro="Las cookies son pequeños archivos que un sitio guarda en tu navegador. Acá te explicamos cuáles usa este sitio y para qué. La versión corta: solo usamos las necesarias para que puedas iniciar sesión; no usamos cookies de publicidad ni de seguimiento."
  >
    <Seccion titulo="Qué guardamos en tu navegador">
      <p>Las dos cookies se crean solo cuando inicias sesión y se borran al cerrarla o cuando pasan 60 minutos.</p>
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-sm">
          <thead className="bg-[#30618C]/10 text-left text-[#263238]">
            <tr>
              <th className="px-3 py-2 font-semibold">Nombre</th>
              <th className="px-3 py-2 font-semibold">Tipo</th>
              <th className="px-3 py-2 font-semibold">Para qué sirve</th>
              <th className="px-3 py-2 font-semibold">Duración</th>
            </tr>
          </thead>
          <tbody>
            {ALMACENADOS.map((c) => (
              <tr key={c.nombre} className="border-t border-gray-200 align-top">
                <td className="px-3 py-2 font-mono text-[13px]">{c.nombre}</td>
                <td className="px-3 py-2 whitespace-nowrap">{c.tipo}</td>
                <td className="px-3 py-2">{c.para}</td>
                <td className="px-3 py-2 whitespace-nowrap">{c.duracion}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>Todas son <strong>necesarias</strong> para que el sitio funcione. Por eso no te pedimos que las aceptes una por una.</p>
    </Seccion>

    <Seccion titulo="Lo que no usamos">
      <p>No usamos cookies de publicidad, de redes sociales ni de analítica de terceros (como Google Analytics o Facebook Pixel).</p>
    </Seccion>

    <Seccion titulo="Servicios externos">
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Google Fonts:</strong> las tipografías del sitio se descargan de Google, que recibe tu dirección IP para enviarlas. No guarda cookies.</li>
        <li><strong>Nager.Date:</strong> consultamos los feriados de Costa Rica para mostrar horarios disponibles. No guarda cookies.</li>
        <li><strong>Groq:</strong> procesa los mensajes que le escribes al asistente virtual Roky. La conexión la hace nuestro servidor, no tu navegador, y no guarda cookies.</li>
      </ul>
    </Seccion>

    <Seccion titulo="Cómo controlarlas">
      <p>Puedes ver y borrar las cookies desde la configuración de tu navegador. Si bloqueas las cookies de este sitio, vas a poder navegar las páginas públicas, pero no vas a poder iniciar sesión.</p>
    </Seccion>

    <Seccion titulo="Más información">
      <p>
        Cómo tratamos tus datos personales está en los{" "}
        <Link to="/terminos" className="text-[#30618C] underline">Términos y condiciones</Link>. Si tienes dudas, llámanos o escríbenos por WhatsApp al{" "}
        <a href={CLINICA.whatsappUrl} target="_blank" rel="noreferrer" className="text-[#30618C] underline">{CLINICA.whatsapp}</a>.
      </p>
    </Seccion>
  </PaginaLegal>
);

export default PoliticaCookies;
