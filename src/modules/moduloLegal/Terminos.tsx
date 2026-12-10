import { Link } from "react-router-dom";
import PaginaLegal, { Seccion } from "./components/PaginaLegal";
import { CLINICA } from "./datosClinica";

const Terminos = () => (
  <PaginaLegal
    titulo="Términos y condiciones"
    intro={`Estos términos regulan el uso del sitio web y de la cuenta de clientes de ${CLINICA.nombre}. Al crear una cuenta o usar el sitio, aceptas estas condiciones. Si no estás de acuerdo, por favor no uses el sitio.`}
  >
    <Seccion titulo="1. Quiénes somos">
      <p>
        {CLINICA.nombre} es una clínica veterinaria ubicada en {CLINICA.ubicacion}. Puedes contactarnos por teléfono o WhatsApp al{" "}
        <a href={CLINICA.whatsappUrl} target="_blank" rel="noreferrer" className="text-[#30618C] underline">{CLINICA.whatsapp}</a>.
      </p>
    </Seccion>

    <Seccion titulo="2. Tu cuenta">
      <ul className="list-disc pl-5 space-y-2">
        <li>Para crear una cuenta tienes que ser mayor de 18 años y dar datos reales y actualizados.</li>
        <li>Eres responsable de mantener tu contraseña en secreto y de lo que se haga con tu cuenta. Si crees que alguien más la está usando, avísanos.</li>
        <li>La sesión se cierra sola después de 60 minutos; para seguir, vuelve a iniciar sesión.</li>
        <li>Podemos suspender o desactivar cuentas que incumplan estos términos.</li>
      </ul>
    </Seccion>

    <Seccion titulo="3. Citas y servicios">
      <ul className="list-disc pl-5 space-y-2">
        <li>Las citas que solicitas en el sitio quedan pendientes hasta que la clínica las confirme según la disponibilidad.</li>
        <li>Algunos servicios, como cirugías u hospitalización, requieren una evaluación previa del veterinario.</li>
        <li>Si no puedes asistir, te pedimos cancelar o reprogramar con anticipación desde “Mis citas” o comunicándote con la clínica.</li>
        <li>Los precios que aparecen en el sitio son referenciales. El monto final lo define la clínica según la valoración de tu mascota.</li>
        <li><strong>En caso de emergencia no uses el sitio ni el asistente virtual:</strong> llama directamente a la clínica.</li>
      </ul>
    </Seccion>

    <Seccion titulo="4. Asistente virtual “Roky”">
      <ul className="list-disc pl-5 space-y-2">
        <li>Roky es un asistente automático que responde con inteligencia artificial. Sus respuestas son orientativas y pueden contener errores: <strong>no reemplazan la consulta con un veterinario</strong>.</li>
        <li>Para responder, tus mensajes se envían a un proveedor externo de inteligencia artificial (Groq). No escribas en el chat datos sensibles, como contraseñas o información de pago.</li>
        <li>Guardamos las preguntas que se le hacen a Roky (y, si iniciaste sesión, tu identificador de usuario) para mejorar el servicio.</li>
        <li>Para que el servicio esté disponible para todos, hay un límite diario de consultas por persona y un límite total por día.</li>
      </ul>
    </Seccion>

    <Seccion titulo="5. Datos personales">
      <p>
        Tratamos tus datos de acuerdo con la Ley N.º 8968 de Protección de la Persona frente al Tratamiento de sus Datos Personales de Costa Rica.
      </p>
      <p><strong>Qué datos guardamos:</strong></p>
      <ul className="list-disc pl-5 space-y-2">
        <li>Datos de tu cuenta: nombre, apellidos, fecha de nacimiento, correo y teléfono. Tu contraseña se guarda cifrada; nadie en la clínica puede verla.</li>
        <li>Datos de tus mascotas: nombre, especie, raza, edad, citas, historial clínico, vacunas y documentos del expediente.</li>
        <li>Facturas de los servicios.</li>
        <li>Las preguntas al asistente virtual y la dirección IP desde la que se hacen, solo para aplicar el límite diario de consultas.</li>
      </ul>
      <p><strong>Para qué los usamos:</strong> para gestionar tu cuenta, tus citas y la atención de tus mascotas, comunicarnos contigo sobre esos servicios y mantener el sitio seguro. No vendemos ni compartimos tus datos con terceros para publicidad.</p>
      <p><strong>Tus derechos:</strong> puedes pedirnos acceder a tus datos, corregirlos o eliminarlos, y retirar tu consentimiento, comunicándote con la clínica. Tu correo y teléfono también puedes actualizarlos desde tu perfil. Ten en cuenta que la clínica puede necesitar conservar el historial clínico y las facturas por obligaciones legales.</p>
      <p>
        Las cookies que usa el sitio están explicadas en la{" "}
        <Link to="/cookies" className="text-[#30618C] underline">Política de cookies</Link>.
      </p>
    </Seccion>

    <Seccion titulo="6. Uso correcto del sitio">
      <p>No está permitido intentar acceder a cuentas o datos de otras personas, interferir con el funcionamiento del sitio, usar el asistente virtual de forma automatizada o abusiva, ni usar el sitio para fines ilegales.</p>
    </Seccion>

    <Seccion titulo="7. Disponibilidad y responsabilidad">
      <p>Hacemos lo posible para que el sitio funcione correctamente, pero puede tener interrupciones por mantenimiento o fallas técnicas. La clínica no se hace responsable por decisiones tomadas únicamente con base en la información del sitio o del asistente virtual sin una consulta veterinaria.</p>
    </Seccion>

    <Seccion titulo="8. Cambios a estos términos">
      <p>Podemos actualizar estos términos. Cuando lo hagamos, cambiaremos la fecha de “Última actualización” al inicio de esta página. Si sigues usando el sitio después de un cambio, se entiende que aceptas la nueva versión.</p>
    </Seccion>

    <Seccion titulo="9. Ley aplicable">
      <p>Estos términos se rigen por las leyes de la República de Costa Rica.</p>
    </Seccion>
  </PaginaLegal>
);

export default Terminos;
