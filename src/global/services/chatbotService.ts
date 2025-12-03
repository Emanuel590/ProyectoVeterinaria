// Configuración y servicios para el Chatbot Roky
// Preparado para implementar las Historias de Usuario (BOT-001 a BOT-007)

export interface MensajeChat {
  id: string;
  texto: string;
  esUsuario: boolean;
  timestamp: Date;
  tipo?: "texto" | "opcion" | "sugerencia" | "error";
}

export interface OpcionRespuesta {
  id: string;
  texto: string;
  accion: string;
  icono?: string;
}

// BOT-001: Consultar horarios de atención
export interface HorarioAtencion {
  dia: string;
  horaInicio: string;
  horaFin: string;
  tipo: "regular" | "fin_semana" | "feriado";
  especial?: string;
}

// BOT-002: Listar servicios principales
export interface ServicioVeterinaria {
  id: string;
  nombre: string;
  descripcion: string;
  categoria:
    | "consulta"
    | "cirugia"
    | "estetica"
    | "urgencia"
    | "laboratorio"
    | "hospitalizacion";
  icono: string;
  disponible: boolean;
  detalles?: string;
}

// BOT-003: Obtener información de contacto
export interface InformacionContacto {
  telefono: string;
  email: string;
  direccion: string;
  ubicacion: {
    lat: number;
    lng: number;
    descripcion: string;
  };
  redesSociales?: {
    facebook?: string;
    instagram?: string;
    whatsapp?: string;
  };
}

// BOT-004: Dirigir a secciones de la aplicación
export interface RedireccionApp {
  seccion:
    | "citas"
    | "servicios"
    | "horarios"
    | "contacto"
    | "urgencias"
    | "perfil";
  ruta: string;
  descripcion: string;
  requiereAutenticacion: boolean;
}

// BOT-005: Saludos y despedidas con tono apropiado
export interface RespuestaContextual {
  tipo: "saludo" | "despedida" | "agradecimiento" | "disculpa";
  contexto: "formal" | "informal" | "neutro";
  respuestas: string[];
}

// BOT-006: Reconocer y responder preguntas fuera de alcance
export interface ManejoConsultaDesconocida {
  pregunta: string;
  sugerencias: string[];
  redireccion?: string;
  contactoHumano: boolean;
}

// BOT-007: Registro de preguntas frecuentes y análisis
export interface PreguntaFrecuente {
  id: string;
  pregunta: string;
  respuesta: string;
  categoria: string;
  frecuencia: number;
  ultimaActualizacion: Date;
  palabrasClave: string[];
}

// Configuración del Bot
export const configuracionBot = {
  nombre: "Roky",
  emoji: "🐕",
  version: "1.0.0",
  modoDemo: true,
  tiempoRespuesta: 1000, // ms
  maxMensajesHistorial: 100,
  idioma: "es",
};

// BOT-001: Horarios de atención
export const horariosAtencion: HorarioAtencion[] = [
  {
    dia: "Lunes a Viernes",
    horaInicio: "08:00",
    horaFin: "18:00",
    tipo: "regular",
  },
  {
    dia: "Sábados",
    horaInicio: "09:00",
    horaFin: "14:00",
    tipo: "fin_semana",
  },
  {
    dia: "Domingos",
    horaInicio: "Cerrado",
    horaFin: "Cerrado",
    tipo: "fin_semana",
    especial: "Urgencias 24/7 disponibles",
  },
];

// BOT-002: Servicios principales
export const serviciosVeterinaria: ServicioVeterinaria[] = [
  {
    id: "SRV-001",
    nombre: "Consultas Veterinarias",
    descripcion: "Revisión general y diagnóstico de salud para tu mascota",
    categoria: "consulta",
    icono: "🩺",
    disponible: true,
    detalles: "Atención personalizada con veterinarios especializados",
  },
  {
    id: "SRV-002",
    nombre: "Vacunación y Desparasitación",
    descripcion: "Protección preventiva para tu mascota",
    categoria: "consulta",
    icono: "💉",
    disponible: true,
  },
  {
    id: "SRV-003",
    nombre: "Cirugías",
    descripcion: "Procedimientos quirúrgicos con equipo especializado",
    categoria: "cirugia",
    icono: "🏥",
    disponible: true,
  },
  {
    id: "SRV-004",
    nombre: "Peluquería Canina y Felina",
    descripcion: "Baño, corte y cuidado estético",
    categoria: "estetica",
    icono: "✂️",
    disponible: true,
  },
  {
    id: "SRV-005",
    nombre: "Urgencias 24/7",
    descripcion: "Atención de emergencias las 24 horas",
    categoria: "urgencia",
    icono: "🚨",
    disponible: true,
    detalles: "Línea directa: 2286-6263",
  },
  {
    id: "SRV-006",
    nombre: "Hospitalización",
    descripcion: "Cuidado intensivo y monitoreo continuo",
    categoria: "hospitalizacion",
    icono: "🏨",
    disponible: true,
  },
  {
    id: "SRV-007",
    nombre: "Análisis de Laboratorio",
    descripcion: "Pruebas diagnósticas completas",
    categoria: "laboratorio",
    icono: "🔬",
    disponible: true,
  },
];

// BOT-003: Información de contacto
export const informacionContacto: InformacionContacto = {
  telefono: "2286-6263",
  email: "info@drsvillalobos.cr",
  direccion:
    "San José, Costa Rica - 800m norte de la Rotonda de Paso Ancho, local esquinero a la par del Bar Su Sitio",
  ubicacion: {
    lat: 9.9281,
    lng: -84.0907,
    descripcion:
      "800m norte de la Rotonda de Paso Ancho, local esquinero a la par del Bar Su Sitio. Encuéntralo en Waze como 'Veterinaria Dr Villalobos'",
  },
  redesSociales: {
    facebook: "facebook.com/drsvillalobos",
    instagram: "@drsvillalobos",
    whatsapp: "+506-8888-8888",
  },
};

// BOT-004: Redirecciones de la aplicación
export const redireccionesApp: RedireccionApp[] = [
  {
    seccion: "citas",
    ruta: "/citas",
    descripcion: "Agendar o consultar citas",
    requiereAutenticacion: true,
  },
  {
    seccion: "servicios",
    ruta: "/servicios",
    descripcion: "Ver todos los servicios disponibles",
    requiereAutenticacion: false,
  },
  {
    seccion: "horarios",
    ruta: "/horarios",
    descripcion: "Consultar horarios de atención",
    requiereAutenticacion: false,
  },
  {
    seccion: "contacto",
    ruta: "/contacto",
    descripcion: "Información de contacto y ubicación",
    requiereAutenticacion: false,
  },
  {
    seccion: "urgencias",
    ruta: "/urgencias",
    descripcion: "Información de urgencias 24/7",
    requiereAutenticacion: false,
  },
  {
    seccion: "perfil",
    ruta: "/perfil",
    descripcion: "Gestionar tu perfil y mascotas",
    requiereAutenticacion: true,
  },
];

// BOT-005: Respuestas contextuales
export const respuestasContextuales: Record<string, RespuestaContextual> = {
  saludo_informal: {
    tipo: "saludo",
    contexto: "informal",
    respuestas: [
      "¡Hola! 👋 ¿Cómo puedo ayudarte hoy?",
      "¡Hey! 🐾 ¿En qué te puedo ayudar?",
      "¡Hola! Es genial verte por aquí. ¿Qué necesitas?",
    ],
  },
  saludo_formal: {
    tipo: "saludo",
    contexto: "formal",
    respuestas: [
      "Buenos días/tardes. ¿En qué puedo asistirle?",
      "Bienvenido/a. ¿Cómo puedo ayudarle hoy?",
      "Saludos. Estoy aquí para asistirle.",
    ],
  },
  despedida: {
    tipo: "despedida",
    contexto: "neutro",
    respuestas: [
      "¡Hasta pronto! 🐾 Cuida mucho a tu mascota.",
      "¡Nos vemos! Si necesitas algo más, aquí estaré.",
      "¡Adiós! Que tengas un excelente día. 😊",
    ],
  },
  agradecimiento: {
    tipo: "agradecimiento",
    contexto: "neutro",
    respuestas: [
      "¡De nada! 😊 Es un placer ayudarte.",
      "¡Con gusto! Para eso estoy aquí.",
      "¡No hay problema! Si necesitas algo más, avísame.",
    ],
  },
};

// BOT-006: Manejo de consultas desconocidas
export const mensajesConsultaDesconocida = {
  respuestaBase: "🤔 Interesante pregunta. Déjame ayudarte mejor:",
  sugerenciasGenerales: [
    "Consultar horarios de atención",
    "Ver servicios disponibles",
    "Agendar una cita",
    "Información de contacto",
    "Hablar con un asesor",
  ],
  contactoHumano: "👤 Si prefieres, puedo conectarte con un asesor humano.",
};

// BOT-007: Preguntas frecuentes (plantilla para análisis)
export const preguntasFrecuentes: PreguntaFrecuente[] = [
  {
    id: "FAQ-001",
    pregunta: "¿Cuál es el horario de atención?",
    respuesta: "Lunes a Viernes: 8:00 AM - 6:00 PM, Sábados: 9:00 AM - 2:00 PM",
    categoria: "horarios",
    frecuencia: 0,
    ultimaActualizacion: new Date(),
    palabrasClave: ["horario", "hora", "abierto", "cerrado", "cuando"],
  },
  {
    id: "FAQ-002",
    pregunta: "¿Atienden emergencias?",
    respuesta: "Sí, tenemos servicio de urgencias 24/7. Llama al 2286-6263",
    categoria: "urgencias",
    frecuencia: 0,
    ultimaActualizacion: new Date(),
    palabrasClave: ["emergencia", "urgencia", "24/7", "noche", "domingo"],
  },
  {
    id: "FAQ-003",
    pregunta: "¿Cómo agendo una cita?",
    respuesta:
      "Puedes agendar llamando al 2286-6263 o usar nuestro sistema en línea",
    categoria: "citas",
    frecuencia: 0,
    ultimaActualizacion: new Date(),
    palabrasClave: ["cita", "agendar", "reservar", "turno", "consulta"],
  },
  {
    id: "FAQ-004",
    pregunta: "¿Dónde están ubicados?",
    respuesta:
      "Estamos en San José, 800m norte de la Rotonda de Paso Ancho, local esquinero a la par del Bar Su Sitio. Búscanos en Waze como 'Veterinaria Dr Villalobos'",
    categoria: "ubicacion",
    frecuencia: 0,
    ultimaActualizacion: new Date(),
    palabrasClave: [
      "ubicacion",
      "direccion",
      "donde",
      "como llegar",
      "waze",
      "paso ancho",
    ],
  },
];

// Función helper para registrar consultas (BOT-007)
export const registrarConsulta = async (
  pregunta: string,
  categoria: string
) => {
  // Esta función será implementada cuando se conecte con backend
  console.log("Consulta registrada:", {
    pregunta,
    categoria,
    timestamp: new Date(),
  });
};

// Función helper para detectar tipo de consulta
export const detectarTipoConsulta = (mensaje: string): string => {
  const mensajeLower = mensaje.toLowerCase();

  if (mensajeLower.match(/horario|hora|abierto|cerrado|cuando/))
    return "horario";
  if (mensajeLower.match(/servicio|ofrec|hac|realizan/)) return "servicios";
  if (mensajeLower.match(/telefono|correo|email|direccion|ubicacion|contacto/))
    return "contacto";
  if (mensajeLower.match(/cita|agendar|reservar|turno/)) return "cita";
  if (mensajeLower.match(/emergencia|urgencia|ayuda|rapido|ahora/))
    return "emergencia";
  if (mensajeLower.match(/hola|buenos|buenas|hey/)) return "saludo";
  if (mensajeLower.match(/gracias|agradec/)) return "agradecimiento";
  if (mensajeLower.match(/adios|chao|hasta|nos vemos/)) return "despedida";

  return "general";
};

export default {
  configuracionBot,
  horariosAtencion,
  serviciosVeterinaria,
  informacionContacto,
  redireccionesApp,
  respuestasContextuales,
  mensajesConsultaDesconocida,
  preguntasFrecuentes,
  registrarConsulta,
  detectarTipoConsulta,
};
