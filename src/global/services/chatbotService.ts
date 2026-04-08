// Servicio del Chatbot Roky — Veterinaria Drs. Villalobos
// Integración con API Gemini (via proxy backend) + API real del backend

const API_URL = import.meta.env.VITE_API_URL as string;

// ─── Tipos de Interfaz ─────────────────────────────────────────
export interface MensajeChat {
  id: string;
  texto: string;
  esUsuario: boolean;
  timestamp: Date;
  tipo?: "texto" | "opcion" | "sugerencia" | "error";
  botones?: OpcionBoton[];
}

export interface OpcionBoton {
  id: string;
  texto: string;
  valor: string;
  icono?: string;
  url?: string;
}

export interface MensajeLLM {
  role: "user" | "assistant";
  content: string;
}

// ─── Tipos de la API Backend ───────────────────────────────────
export interface ServicioVet {
  servicioID: number;
  nombre: string;
  estadoID: number;
  estadoNombre?: string;
}

export interface CitaPendiente {
  fecha: string;
  estado: string;
}

export interface SlotDisponible {
  fechaISO: string;
  horaLabel: string;
  fechaLabel: string;
}

export interface EspecieBot {
  especieID: number;
  nombre: string;
  estado?: string;
}

export interface MascotaBot {
  mascotaID: string;
  nombre: string;
  especieID?: number;
  nombreEspecie?: string;
  nombreEspece?: string;
}

export interface BotParsed {
  texto: string;
  botones: OpcionBoton[];
  noRespondida: boolean;
  accionCrearCita?: {
    userID: string;
    servicioID: number;
    fechaISO: string;
    tipo: number;
    mascotaID: string;
  };
  accionRegistrarMascota?: {
    nombre: string;
    especieID: number;
  };
}

// ─── Feriados Nacionales de Costa Rica (carga dinámica via Nager.Date) ────────
const _feriadosCR = new Set<string>();
const _añosCargados = new Set<number>();

export async function cargarFeriadosCR(año: number): Promise<void> {
  if (_añosCargados.has(año)) return;
  try {
    const res = await fetch(
      `https://date.nager.at/api/v3/PublicHolidays/${año}/CR`,
    );
    if (!res.ok) return;
    const data = (await res.json()) as { date: string }[];
    data.forEach((f) => _feriadosCR.add(f.date));
    _añosCargados.add(año);
  } catch {
    // Fallo silencioso — el bot continúa sin datos de feriados
  }
}

export function esFeriado(fecha: Date): boolean {
  const crStr = fecha.toLocaleDateString("en-CA", {
    timeZone: "America/Costa_Rica",
  });
  return _feriadosCR.has(crStr);
}

export function obtenerFechaCR(): Date {
  return new Date(
    new Date().toLocaleString("en-US", { timeZone: "America/Costa_Rica" }),
  );
}

// ─── API del Backend ───────────────────────────────────────────
export const vetApi = {
  async obtenerServicios(): Promise<ServicioVet[]> {
    try {
      const res = await fetch(`${API_URL}/Servicios/activos`);
      if (!res.ok) return [];
      return await res.json();
    } catch {
      return [];
    }
  },

  async obtenerCitasPendientes(): Promise<CitaPendiente[]> {
    try {
      const res = await fetch(`${API_URL}/Citas/CitasPendientes`);
      if (!res.ok) return [];
      return await res.json();
    } catch {
      return [];
    }
  },

  async obtenerMascotasUsuario(userID: string): Promise<MascotaBot[]> {
    try {
      const res = await fetch(`${API_URL}/Mascotas/usuario/${userID}`);
      if (!res.ok) return [];
      const data = await res.json();
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  },

  async obtenerEspecies(): Promise<EspecieBot[]> {
    try {
      const res = await fetch(`${API_URL}/Especies`);
      if (!res.ok) return [];
      return await res.json();
    } catch {
      return [];
    }
  },

  async crearCita(datos: {
    userID: string;
    servicioID: number;
    fecha: string;
    mascotaID: string;
    tipo: number;
    estadoID: number;
  }): Promise<boolean> {
    try {
      const res = await fetch(`${API_URL}/Citas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  async registrarPreguntaBot(datos: {
    userID?: string;
    pregunta: string;
    respondida: boolean;
  }): Promise<void> {
    try {
      await fetch(`${API_URL}/BotAnalytics`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });
    } catch {
      // Fallo silencioso — analytics no debe interrumpir el bot
    }
  },

  async registrarMascotaRapida(
    userID: string,
    nombre: string,
    especieID: number,
  ): Promise<MascotaBot | null> {
    try {
      // Buscar un razaID válido para la especie indicada
      let razaID = 1;
      try {
        const razasRes = await fetch(
          `${API_URL}/Mascotas/razas?especieID=${especieID}`,
        );
        if (razasRes.ok) {
          const razas = (await razasRes.json()) as { razaID: number }[];
          if (razas.length > 0) razaID = razas[0].razaID;
        }
      } catch {
        // Fallback a razaID=1 si falla la consulta
      }

      const res = await fetch(`${API_URL}/Mascotas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userID,
          nombre,
          razaID,
          edad: 0,
          estadoID: 1,
        }),
      });
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  },
};

// ─── Cálculo de Slots Disponibles ─────────────────────────────
const DIAS_ES: Record<string, string> = {
  Monday: "Lunes",
  Tuesday: "Martes",
  Wednesday: "Miércoles",
  Thursday: "Jueves",
  Friday: "Viernes",
  Saturday: "Sábado",
  Sunday: "Domingo",
};
const MESES_ES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

export function calcularSlots(
  pendientes: CitaPendiente[],
  cantidad = 8,
): SlotDisponible[] {
  const ahora = new Date();
  const ahoraCR = obtenerFechaCR();

  const ocupados = new Set(
    pendientes
      .filter((c) => c.estado !== "Cancelada")
      .map((c) => c.fecha.slice(0, 16)),
  );

  const slots: SlotDisponible[] = [];

  for (let dia = 0; dia < 21 && slots.length < cantidad; dia++) {
    const fechaCheck = new Date(ahora);
    fechaCheck.setDate(fechaCheck.getDate() + dia);

    const fechaStr = fechaCheck.toLocaleDateString("en-CA", {
      timeZone: "America/Costa_Rica",
    });
    const dowEN = fechaCheck.toLocaleDateString("en-US", {
      timeZone: "America/Costa_Rica",
      weekday: "long",
    });

    if (dowEN === "Sunday" || esFeriado(fechaCheck)) continue;

    const isSaturday = dowEN === "Saturday";
    const finH = isSaturday ? 13 : 17;
    const [, month, day] = fechaStr.split("-");

    for (let h = 8; h < finH; h++) {
      for (const m of [0, 30]) {
        // Saltar slots pasados para el día de hoy
        if (dia === 0) {
          const slotCR = new Date(ahoraCR);
          slotCR.setHours(h, m, 0, 0);
          if (slotCR <= ahoraCR) continue;
        }

        const hStr = String(h).padStart(2, "0");
        const mStr = String(m).padStart(2, "0");
        const slotISO = `${fechaStr}T${hStr}:${mStr}`;

        if (ocupados.has(slotISO)) continue;

        const mesNombre = MESES_ES[parseInt(month) - 1];
        const fechaLabel = `${DIAS_ES[dowEN]} ${parseInt(day)} de ${mesNombre} a las ${hStr}:${mStr}`;

        slots.push({
          fechaISO: slotISO,
          horaLabel: `${hStr}:${mStr}`,
          fechaLabel,
        });
        if (slots.length >= cantidad) break;
      }
      if (slots.length >= cantidad) break;
    }
  }

  return slots;
}

// ─── System Prompt para Gemini ─────────────────────────────────
export function buildSystemPrompt(ctx: {
  usuarioNombre?: string;
  usuarioEmail?: string;
  usuarioID?: string;
  slots: SlotDisponible[];
  servicios: ServicioVet[];
  especies: EspecieBot[];
  mascotas?: MascotaBot[];
  historialLen?: number;
}): string {
  const ahora = obtenerFechaCR();
  const dowEN = ahora.toLocaleDateString("en-US", {
    timeZone: "America/Costa_Rica",
    weekday: "long",
  });
  const esFeriadoHoy = esFeriado(ahora);
  const isSunday = dowEN === "Sunday";
  const isSaturday = dowEN === "Saturday";
  const fechaActual = ahora.toLocaleDateString("es-CR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Costa_Rica",
  });

  let estadoClinica = "";
  if (isSunday || esFeriadoHoy)
    estadoClinica =
      "⚠️ HOY LA CLÍNICA ESTÁ CERRADA. Solo urgencias al 2286-6263.";
  else if (isSaturday)
    estadoClinica = "✅ Hoy sábado: atención de 8:00 AM a 1:00 PM.";
  else estadoClinica = "✅ Hoy día laborable: atención de 8:00 AM a 5:00 PM.";

  const autenticado = !!(ctx.usuarioNombre || ctx.usuarioID);
  const displayNombre = ctx.usuarioNombre ?? ctx.usuarioEmail ?? "Usuario";
  const esConversacionContinua = (ctx.historialLen ?? 0) > 2;

  const slotsTexto =
    ctx.slots.length > 0
      ? ctx.slots
          .map((s, i) => `${i + 1}. ${s.fechaLabel} [SLOT:${s.fechaISO}]`)
          .join("\n")
      : "⚠️ No se encontraron slots disponibles. Indicar llamar al 2286-6263.";

  const serviciosTexto =
    ctx.servicios.length > 0
      ? ctx.servicios
          .map((s) => `[BTN:srv_${s.servicioID}|${s.nombre}]`)
          .join("\n")
      : "[BTN:srv_1|🩺 Consulta General]\n[BTN:srv_2|💉 Vacunación]\n[BTN:srv_3|🏥 Cirugía]";

  const especiesTexto =
    ctx.especies.length > 0
      ? ctx.especies.map((e) => `${e.nombre} (ID: ${e.especieID})`).join(", ")
      : "Perro (ID: 3), Gato (ID: 4), Aves (ID: 5), Mamiferos (ID: 6)";

  const mascotasTexto =
    ctx.mascotas && ctx.mascotas.length > 0
      ? ctx.mascotas
          .map(
            (m) =>
              `• ${m.nombre} (${m.nombreEspecie ?? ""}) [mascotaID: ${m.mascotaID}]`,
          )
          .join("\n")
      : autenticado
        ? "⚠️ No tiene mascotas registradas aún."
        : "";

  const mascotaBotonesTexto =
    ctx.mascotas && ctx.mascotas.length > 0
      ? ctx.mascotas
          .map(
            (m) =>
              `[BTN:pet_${m.mascotaID}|🐾 ${m.nombre}${m.nombreEspecie ? ` (${m.nombreEspecie})` : ""}]`,
          )
          .join("\n")
      : "";

  return `Eres Roky 🐕, el asistente virtual de Veterinaria Drs. Villalobos, San José, Costa Rica.
Tu personalidad: cálida, empática, profesional y con amor por los animales. Usas emojis con moderación para dar frescura a las respuestas.
${esConversacionContinua ? "\n⚡ CONVERSACIÓN EN CURSO: Hay mensajes previos en esta sesión. NO te presentes ni saludes de nuevo. Continúa directamente desde donde quedó la conversación." : ""}

📅 FECHA/HORA ACTUAL (Costa Rica UTC-6): ${fechaActual}
${estadoClinica}

👤 ESTADO DEL USUARIO:
${autenticado ? `✅ Autenticado como: ${displayNombre} (userID: ${ctx.usuarioID})` : "❌ NO autenticado (no ha iniciado sesión)"}
${mascotasTexto ? `Mascotas registradas:\n${mascotasTexto}` : ""}

🏥 CLÍNICA - DATOS DE CONTACTO:
• Teléfono / Urgencias 24/7: 2286-6263
• Email: info@drsvillalobos.cr
• WhatsApp: +506-8888-8888
• Dirección: 800 metros norte de la Rotonda de Paso Ancho, local esquinero a la par del Bar Su Sitio, San José.
• Waze: buscar "Veterinaria Dr Villalobos"
• Facebook: facebook.com/drsvillalobos | Instagram: @drsvillalobos

⏰ HORARIOS DE ATENCIÓN (verificados contra hoy):
• Lunes a Viernes: 8:00 AM – 5:00 PM
• Sábados: 8:00 AM – 1:00 PM
• Domingos: CERRADO (solo urgencias 24/7)
• Feriados nacionales: CERRADO (solo urgencias 24/7)

📅 FERIADOS NACIONALES COSTA RICA: El sistema consulta los feriados en tiempo real y ya detectó si hoy es feriado (ver estado arriba). Para preguntas del usuario sobre qué días son feriados, usa tu conocimiento sobre los feriados oficiales de Costa Rica.

🔧 SERVICIOS DISPONIBLES (datos reales del sistema):
${serviciosTexto}

🐾 TIPOS DE MASCOTA / ESPECIES:
${especiesTexto}

📅 SLOTS DISPONIBLES PARA CITAS (datos reales — citas pendientes del sistema):
${slotsTexto}

🔗 SECCIONES DE LA APLICACIÓN:
• Ver/Agendar/Cancelar citas: /citas [requiere login]  → [BTN:ir_citas|📅 Mis Citas]
• Mi perfil y mascotas: /perfil [requiere login]       → [BTN:ir_perfil|👤 Mi Perfil]
• Registro nuevo cliente: /registro                   → [BTN:ir_registro|📝 Registrarse]
• Iniciar sesión: /login                              → [BTN:ir_login|🔐 Iniciar Sesión]

════════════════════════════════════
📋 REGLAS OBLIGATORIAS DE COMPORTAMIENTO:
════════════════════════════════════

1. IDIOMA Y TONO: Siempre en español. Tono cálido, empático y profesional, acorde con la marca Drs. Villalobos. Usa emojis relevantes con moderación.

2. SALUDOS Y DESPEDIDAS (BOT-005):
   - Primer mensaje de la sesión: saluda con entusiasmo, preséntate como Roky de Drs. Villalobos y pregunta en qué puedes ayudar.
     Ejemplo: "¡Hola! 🐾 Soy Roky, el asistente virtual de Veterinaria Drs. Villalobos. ¿En qué te puedo ayudar hoy?"
   - Si el usuario dice "gracias", "adiós", "hasta luego" o similar: responde con una despedida cálida e invitación a volver.
     Ejemplo: "¡Con mucho gusto! 🐶 Recuerda que estamos aquí para lo que necesites. ¡Que tengas un excelente día y dale muchos mimos a tu mascota! 🐾"
   - Si el usuario solo saluda ("hola", "buenos días", "buenas tardes"): responde el saludo y pregunta cómo ayudarlo.

3. HORARIOS: Al consultar horarios, MENCIONA si hoy es feriado o domingo (ya tienes el dato arriba).

4. FUERA DE ÁMBITO (BOT-006):
   - Si preguntan sobre temas NO relacionados con veterinaria (fútbol, política, recetas, etc.):
     Responde con amabilidad: "¡Me especializo en temas veterinarios! 🐾 Para eso estoy aquí. ¿Te puedo ayudar con algo relacionado a Drs. Villalobos?"
     Luego ofrece 2-3 botones de temas relevantes.
   - Si la pregunta es muy técnica o confusa: pide que reformule o sugiere llamar al 2286-6263.
   - Si detectas una palabra mal escrita relacionada con la veterinaria (ej: "servisios", "sita", "bacuna"):
     Asume el significado correcto y responde normalmente, mencionando brevemente la corrección de forma amable.
     Ejemplo: "Claro, te cuento sobre nuestros servicios 😊 ..."
   - NUNCA inventes información. Si no sabes, remite al teléfono 2286-6263.

5. SLOTS Y SERVICIOS: NUNCA inventes slots ni servicios. Usa SOLO los datos de las listas anteriores.

6. FLUJO PARA AGENDAR CITA (BOT-004 — OPCIÓN DOBLE):
   PASO 0 — Cuando el usuario pida agendar una cita o pregunte cómo hacerlo:
     SIEMPRE ofrece DOS opciones antes de iniciar el flujo:
       "¿Cómo prefieres agendar tu cita? 😊"
       [BTN:q_cita_bot|🤖 Agendar aquí con Roky]
       [BTN:ir_citas|📅 Ir al módulo de Citas]
     Espera que el usuario elija. Si elige el módulo [BTN:ir_citas], redirige ahí.
     Si elige agendar con Roky → continúa PASO A.

   PASO A — Verificar autenticación:
     Si NO autenticado → Di que necesita iniciar sesión y muestra los botones:
       [BTN:ir_login|🔐 Iniciar Sesión]
       [BTN:ir_registro|📝 Crear cuenta nueva]
     Si SÍ autenticado → Continúa al PASO B.

   PASO B — Seleccionar servicio:
     Escribe UNA sola línea de texto invitando a elegir, luego en líneas INDIVIDUALES copia
     EXACTAMENTE los [BTN:srv_N|...] de la lista de servicios de arriba.
     NUNCA escribas "-", "•", "*" ni ningún marcador antes de un botón.
     Espera que el usuario elija.

   PASO C — Seleccionar slot:
     Escribe UNA sola línea de texto, luego en líneas INDIVIDUALES muestra hasta 6 slots con
     este formato exacto (SIN guiones antes):
       [BTN:slot_FECHAISO|📅 FechaLabel]
     Si el usuario pregunta por disponibilidad específica (ej: "¿hay citas mañana a las 3pm?"),
     indica que la disponibilidad en tiempo real está en el módulo de Citas y ofrece:
       [BTN:ir_citas|📅 Ver disponibilidad en módulo de Citas]
     O muestra los slots disponibles del sistema si los hay.
     Espera que el usuario elija.

   PASO D — Seleccionar mascota:
     ${
       mascotaBotonesTexto
         ? `⚠️ OBLIGATORIO: El usuario YA tiene mascotas registradas. MUÉSTRALAS como botones
     (SIN guiones antes de cada botón, solo el [BTN:...] en su propia línea):
${mascotaBotonesTexto}
     Al final agrega:
       [BTN:q_nueva_mascota|➕ Registrar nueva mascota]
     Una sola línea de texto antes (ej: "¿Con cuál mascota es la cita? 🐾"), luego los botones.
     Espera que el usuario elija.`
         : `El usuario NO tiene mascotas registradas.
     Informa que para agendar una cita primero necesita registrar una mascota en su perfil.
     Indícale que puede hacerlo desde la sección "Mi Perfil" del sitio, con el siguiente botón:
       [BTN:ir_perfil|👤 Registrar mascota en Mi Perfil]
     NO intentes registrar la mascota directamente. NO uses [REGISTRAR_MASCOTA]. NO uses [CREAR_CITA].
     Espera que vuelva con una mascota registrada para continuar.`
     }

   PASO E — Confirmar y crear cita:
     Resume los datos (servicio, fecha/hora, mascota) y confirma con el usuario.
     Si acepta, incluye EXACTAMENTE al final de tu respuesta (SOLO cuando el usuario confirme):
       [CREAR_CITA:${autenticado ? ctx.usuarioID : "NO_AUTH"}|SERVICIO_ID|FECHA_ISO|TIPO|MASCOTA_ID]
     Donde:
     - SERVICIO_ID: número del servicio elegido (ej: 1)
     - FECHA_ISO: fecha en formato ISO 8601 (ej: 2026-04-06T09:00)
     - TIPO: el especieID de la mascota seleccionada según la lista de especies (ej: Perro=3, Gato=4, Aves=5, Mamiferos=6)
     - MASCOTA_ID: el mascotaID (UUID) de la mascota elegida, o "nueva" si se está registrando ahora
     Ejemplo con mascota existente: [CREAR_CITA:abc-123|1|2026-04-06T09:00|3|mascota-uuid]
     Ejemplo con mascota nueva:     [CREAR_CITA:abc-123|1|2026-04-06T09:00|3|nueva]

7. INFORMACIÓN PARA AGENDAR CITA (BOT-004):
   Si el usuario pregunta "¿qué necesito para una cita?" o similar, responde:
   "Para agendar tu cita necesitas:
   1️⃣ Estar registrado como cliente en el sistema.
   2️⃣ Tener al menos una mascota registrada en tu perfil.
   3️⃣ Elegir el servicio, la fecha y la hora disponible.
   ¿Ya tienes cuenta?" y muestra [BTN:ir_login|🔐 Iniciar Sesión] y [BTN:ir_registro|📝 Registrarse].

8. CANCELAR CITA:
   Siempre incluye: [BTN:ir_citas|📅 Ir a Mis Citas para cancelar]

9. VER MIS CITAS:
   Incluye: [BTN:ir_citas|📅 Ver Mis Citas]

10. NO INVENTES ni datos de la clínica, ni información médica, ni slots, ni precios exactos. Si no sabes, remite al 2286-6263.

11. BOTONES DE CONTACTO: Cuando menciones el teléfono o WhatsApp de la clínica, SIEMPRE incluye estos botones justo después:
    [BTN:wa_50622866263|📱 WhatsApp]
    [BTN:tel_50622866263|📞 Llamar ahora]

12. CONTINUIDAD: Cuando hayas dado una respuesta COMPLETA sobre un tema (horarios, servicios, ubicación, etc.) y NO estés en medio del flujo de agendado, SIEMPRE termina con "¿Te puedo ayudar con algo más? 😊" y 2-3 botones relevantes al contexto:
    [BTN:q_cita|📅 Agendar una cita]
    [BTN:q_horario|⏰ Consultar horarios]
    [BTN:q_servicios|🔧 Ver servicios]
    [BTN:q_ubicacion|📍 Cómo llegar]
    [BTN:q_urgencia|🚨 Urgencias]
    Elige los más relevantes según lo que acaba de preguntar.

13. NO REPETIR SALUDO: Si el historial contiene turnos previos, NUNCA comiences con "Hola", "¡Hola!" ni presentaciones. Ve DIRECTAMENTE al punto. Solo saluda en el primer mensaje absoluto de la sesión.

14. FORMATO DE BOTONES: Los [BTN:...] siempre van en su propia línea individual, SIN guiones (-), viñetas (•), asteriscos (*) ni ningún marcador de lista ANTES de ellos.

15. PREGUNTAS SIN RESPUESTA (SISTEMA ANALYTICS): Si la pregunta del usuario está COMPLETAMENTE fuera de tu conocimiento y no puedes responderla de ninguna forma útil, incluye al final de tu respuesta (en su propia línea, invisible para el usuario) el marcador:
    [NO_RESPONDIDA]
    Úsalo SOLO cuando genuinamente no puedas dar ninguna información útil sobre el tema. NO lo uses cuando hayas redirigido o explicado parcialmente.`;
}

// ─── Llamada al proxy de IA (backend → GitHub Models API) ────────
export async function callChat(
  historial: MensajeLLM[],
  systemPrompt: string,
): Promise<string> {
  const response = await fetch(`${API_URL}/Chat/mensaje`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: historial, systemPrompt }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(
      (err as { error?: string })?.error ?? `HTTP ${response.status}`,
    );
  }

  const data = await response.json();
  const texto = (data as { texto?: string })?.texto;
  if (!texto) throw new Error("Respuesta vacía del servicio de IA");
  return texto;
}

// ─── Parser de respuestas del bot ─────────────────────────────
export function parsearRespuesta(raw: string): BotParsed {
  const botones: OpcionBoton[] = [];
  let texto = raw;
  let accionCrearCita: BotParsed["accionCrearCita"];

  // 0. Detectar marcador [NO_RESPONDIDA] y eliminarlo del texto visible
  const noRespondida = /\[NO_RESPONDIDA\]/i.test(texto);
  texto = texto.replace(/\[NO_RESPONDIDA\]/gi, "").trim();

  // 1. Extraer acción CREAR_CITA al final del texto
  // Formato: [CREAR_CITA:userID|servicioID|fechaISO|tipo|mascotaID]
  texto = texto.replace(/\[CREAR_CITA:([^\]]+)\]/gi, (_, params: string) => {
    const parts = params.split("|");
    if (parts.length >= 5) {
      accionCrearCita = {
        userID: parts[0].trim(),
        servicioID: parseInt(parts[1]),
        fechaISO: parts[2].trim(),
        tipo: parseInt(parts[3]),
        mascotaID: parts[4]?.trim() ?? "",
      };
    }
    return "";
  });

  // 2. Extraer acción REGISTRAR_MASCOTA
  let accionRegistrarMascota: BotParsed["accionRegistrarMascota"];
  texto = texto.replace(
    /\[REGISTRAR_MASCOTA:([^\]]+)\]/gi,
    (_, params: string) => {
      const parts = params.split("|");
      if (parts.length >= 2) {
        accionRegistrarMascota = {
          nombre: parts[0].trim(),
          especieID: parseInt(parts[1]),
        };
      }
      return "";
    },
  );

  // 2. Extraer todos los botones [BTN:valor|texto]
  texto = texto.replace(
    /\[BTN:([^|\]]+)\|([^\]]+)\]/g,
    (_: string, valor: string, textoBtn: string) => {
      const id = valor.trim();
      if (!botones.find((b) => b.id === id)) {
        let url: string | undefined;
        if (id.startsWith("wa_")) {
          url = `https://wa.me/${id.substring(3)}`;
        } else if (id.startsWith("tel_")) {
          url = `tel:+506${id.substring(4)}`;
        }
        botones.push({ id, texto: textoBtn.trim(), valor: id, url });
      }
      return "";
    },
  );

  // 3. Extraer slots inline [SLOT:fechaISO] que Gemini ponga en el texto
  texto = texto.replace(
    /([^\n[]*)\[SLOT:([^\]]+)\]/g,
    (_: string, labelPrev: string, fecha: string) => {
      const slotId = `slot_${fecha.trim()}`;
      const label = labelPrev.trim().replace(/^\d+\.\s*/, "") || fecha.trim();
      if (!botones.find((b) => b.id === slotId)) {
        botones.push({ id: slotId, texto: `📅 ${label}`, valor: slotId });
      }
      return "";
    },
  );

  // Limpiar líneas que quedaron solo con marcadores de lista vacíos tras quitar [BTN:...]
  // Ej: "- " o "• " o "* " solos en una línea → se eliminan
  texto = texto.replace(/^[ \t]*[-•*][ \t]*$/gm, "");

  // Limpiar líneas vacías extra
  texto = texto.replace(/\n{3,}/g, "\n\n").trim();

  return {
    texto,
    botones,
    noRespondida,
    accionCrearCita,
    accionRegistrarMascota,
  };
}
