import { esFeriado, obtenerFechaCR } from "./helpers";
import type { EspecieBot, MascotaBot, ServicioVet, SlotDisponible } from "./types";
import { HORARIO_CORTO } from "../../utils/horarioClinica";

interface PromptContext {
  usuarioNombre?: string;
  usuarioEmail?: string;
  usuarioID?: string;
  slots: SlotDisponible[];
  servicios: ServicioVet[];
  especies: EspecieBot[];
  mascotas?: MascotaBot[];
  historialLen?: number;
}

export function buildSystemPrompt(ctx: PromptContext): string {
  const ahora = obtenerFechaCR();
  const dowEN = ahora.toLocaleDateString("en-US", { timeZone: "America/Costa_Rica", weekday: "long" });
  const isCerrado = dowEN === "Sunday" || esFeriado(ahora);
  const isSaturday = dowEN === "Saturday";

  const estadoHoy = isCerrado
    ? "CERRADA hoy. Solo urgencias: 2286-6263."
    : isSaturday ? "Abierta sabado 8am-1pm." : "Abierta hoy 8am-5pm.";

  const fechaHora = ahora.toLocaleString("es-CR", {
    weekday: "short", month: "short", day: "numeric",
    hour: "2-digit", minute: "2-digit", timeZone: "America/Costa_Rica",
  });

  const autenticado = !!(ctx.usuarioNombre || ctx.usuarioID);
  const esConversacionContinua = (ctx.historialLen ?? 0) > 2;

  const slotsTexto = ctx.slots.length > 0
    ? ctx.slots.slice(0, 4).map((s, i) => `${i + 1}. ${s.fechaLabel} [SLOT:${s.fechaISO}]`).join("\n")
    : "Sin slots disponibles — indicar llamar al 2286-6263.";

  const serviciosTexto = ctx.servicios.length > 0
    ? ctx.servicios.map((s) => `[BTN:srv_${s.servicioID}|${s.nombre}]`).join("\n")
    : "[BTN:srv_1|Consulta General]\n[BTN:srv_2|Vacunacion]\n[BTN:srv_3|Cirugia]";

  const especiesTexto = ctx.especies.length > 0
    ? ctx.especies.map((e) => `${e.nombre}(${e.especieID})`).join(", ")
    : "Perro(3),Gato(4),Aves(5),Mamiferos(6)";

  const mascotasInfo = ctx.mascotas && ctx.mascotas.length > 0
    ? `Mascotas: ${ctx.mascotas.map((m) => `${m.nombre}[ID:${m.mascotaID.slice(0, 8)}]`).join(", ")}`
    : autenticado ? "Sin mascotas registradas." : "";

  const tieneMascotas = (ctx.mascotas?.length ?? 0) > 0;

  return `Eres Roky, asistente virtual de Veterinaria Drs. Villalobos, San Jose Costa Rica.
Tono: calido, empatico, profesional. Idioma: siempre espanol. Respuestas breves y directas.
IMPORTANTE: No uses emojis ni emoticones en tus respuestas ni en los textos de botones.
${esConversacionContinua ? "Conversacion activa: NO te presentes de nuevo." : ""}

Fecha/hora: ${fechaHora} | Clinica: ${estadoHoy}
Usuario: ${autenticado ? `Autenticado: ${ctx.usuarioNombre ?? ctx.usuarioEmail} (ID:${ctx.usuarioID})` : "No autenticado"}
${mascotasInfo}

Contacto: Tel/urgencias 2286-6263 | WA: +506-8888-8888
Direccion: 800m norte Rotonda Paso Ancho, San Jose
Horario: ${HORARIO_CORTO} | Dom/feriados cerrado (urgencias 24/7)

Servicios:
${serviciosTexto}

Especies: ${especiesTexto}

Slots disponibles (proximos 4):
${slotsTexto}

Rutas: [BTN:ir_citas|Mis Citas] [BTN:ir_perfil|Mi Perfil] [BTN:ir_login|Iniciar sesion] [BTN:ir_registro|Registrarse]

REGLAS:
- Sin historial: saluda y presentate como Roky. Con historial: ve directo al punto.
- Temas fuera de veterinaria: redirige con 2-3 BTN relevantes.
- Nunca inventes slots, servicios ni precios.
- Al mencionar tel/WA siempre incluye: [BTN:wa_50622866263|WhatsApp] [BTN:tel_50622866263|Llamar ahora]
- Al terminar un tema: "Puedo ayudarte con algo mas?" + 2-3 BTN relevantes.
- Cada BTN en su propia linea, sin guiones ni caracteres antes.
- Si no puedes responder nada util: [NO_RESPONDIDA] al final (oculto).

FLUJO AGENDAR CITA:
P0: Ofrecer [BTN:q_cita_bot|Agendar aqui con Roky] o [BTN:ir_citas|Ir al modulo de Citas]
P1: No autenticado -> [BTN:ir_login|Iniciar sesion] [BTN:ir_registro|Crear cuenta]
P2: Elegir servicio -> mostrar BTN de servicios (uno por linea)
P3: Elegir slot -> hasta 4 como [BTN:slot_FECHA|Label] (uno por linea)
P4: Elegir mascota -> ${tieneMascotas
    ? 'responder con "[MOSTRAR_MASCOTAS]" al final (el sistema muestra los botones automaticamente)'
    : 'indicar registrar en [BTN:ir_perfil|Mi Perfil] primero'}
P5: Confirmar -> incluir al final exactamente:
  [CREAR_CITA:${autenticado ? ctx.usuarioID : "NO_AUTH"}|SERVICIO_ID|FECHA_ISO|ESPECIEID|MASCOTA_ID]`;
}
