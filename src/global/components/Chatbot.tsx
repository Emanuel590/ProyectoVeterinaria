import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Minimize2, Maximize2 } from "lucide-react";
import { calendarInfo } from "../../modules/moduloInicio/utils/calendarInfo";

interface Mensaje {
  id: string;
  texto: string;
  esUsuario: boolean;
  timestamp: Date;
}

interface ConfiguracionBot {
  nombre: string;
  emoji?: string;
  avatarUrl?: string;
  estado: "en_linea" | "ausente" | "ocupado";
  modoDemo: boolean;
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [configuracion] = useState<ConfiguracionBot>({
    nombre: "Roky",
    avatarUrl: "/images/roky-avatar.png",
    emoji: "🐕", // Fallback si no carga la imagen
    estado: "en_linea",
    modoDemo: true,
  });
  const [mensajes, setMensajes] = useState<Mensaje[]>([
    {
      id: "1",
      texto:
        "¡Hola! 🐾 Soy Roky, tu asistente virtual de la Veterinaria Drs. Villalobos. ¿En qué puedo ayudarte hoy?\n\n💡 Puedo mostrarte las próximas citas disponibles, horarios, servicios y más.",
      esUsuario: false,
      timestamp: new Date(),
    },
  ]);
  const [inputMensaje, setInputMensaje] = useState("");
  const [escribiendo, setEscribiendo] = useState(false);
  const mensajesEndRef = useRef<HTMLDivElement>(null);

  // Respuestas predefinidas para modo presentación
  const respuestasPredefinidas: Record<string, string> = {
    hola: "¡Hola! 👋 Es un placer saludarte. ¿Cómo puedo asistirte hoy?",
    horario:
      "⏰ Nuestro horario de atención es:\n\n• Lunes a Viernes: 8:00 AM - 6:00 PM\n• Sábados: 9:00 AM - 2:00 PM\n• Domingos: Cerrado\n\n¡Te esperamos!",
    servicios:
      "🏥 Ofrecemos los siguientes servicios:\n\n• Consultas veterinarias\n• Vacunación y desparasitación\n• Cirugías\n• Peluquería canina y felina\n• Urgencias 24/7\n• Hospitalización\n• Análisis de laboratorio",
    cita: "📅 Para agendar una cita, puedo mostrarte los espacios disponibles. Solo pregúntame: '¿Cuándo hay citas disponibles?'\n\nTambién puedes:\n1. Llamar al: 2286-6263\n2. Usar nuestro sistema de citas en línea\n3. Visitarnos directamente",
    precio:
      "💰 Los precios varían según el servicio. Te recomiendo contactar directamente para una cotización personalizada.\n\n¿Te gustaría información sobre algún servicio específico?",
    ubicacion:
      "📍 Nos encontramos en:\n\nSan José, Costa Rica\n800m norte de la Rotonda de Paso Ancho\nLocal esquinero a la par del Bar Su Sitio\n\n🗺️ Encuéntranos en Waze como 'Veterinaria Dr Villalobos'\n\n¿Necesitas más indicaciones?",
    emergencia:
      "🚨 Para emergencias urgentes:\n\n• Llama al: 2286-6263 (24/7)\n• Si es grave, acude directamente a nuestra clínica\n• Mantén la calma y sigue las indicaciones del veterinario\n\n📍 800m norte de la Rotonda de Paso Ancho, local esquinero a la par del Bar Su Sitio\n\n¿Tu mascota necesita atención urgente ahora?",
    gracias:
      "😊 ¡De nada! Es un placer ayudarte. Si necesitas algo más, aquí estaré. ¡Cuida mucho a tu mascota! 🐾",
    ayuda:
      "❓ Puedo ayudarte con información sobre:\n\n• Horarios de atención\n• Servicios disponibles\n• Próximas citas disponibles 📅\n• Precios y costos\n• Ubicación\n• Emergencias\n• Consejos para mascotas\n\n¿Qué te gustaría saber?",
    consejos:
      "💡 Algunos consejos para el cuidado de tu mascota:\n\n• Mantén sus vacunas al día\n• Alimentación balanceada\n• Ejercicio diario\n• Visitas veterinarias regulares\n• Mucho amor y atención 🐾\n\n¿Quieres consejos sobre algo específico?",
  };

  const scrollToBottom = () => {
    mensajesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [mensajes]);

  // Función para obtener próximas citas disponibles
  const obtenerProximasCitasDisponibles = (): string => {
    const ahora = new Date();

    // Horarios de atención de la veterinaria
    const horariosAtencion = [
      { dia: 1, inicio: 8, fin: 18 }, // Lunes
      { dia: 2, inicio: 8, fin: 18 }, // Martes
      { dia: 3, inicio: 8, fin: 18 }, // Miércoles
      { dia: 4, inicio: 8, fin: 18 }, // Jueves
      { dia: 5, inicio: 8, fin: 18 }, // Viernes
      { dia: 6, inicio: 9, fin: 14 }, // Sábado
    ];

    // Obtener citas ocupadas
    const citasOcupadas = calendarInfo.map((cita) => ({
      inicio: new Date(cita.start),
      fin: new Date(cita.end),
    }));

    // Buscar próximos 3 espacios disponibles
    const espaciosDisponibles: { fecha: Date; hora: string }[] = [];
    let diasBuscados = 0;
    const fechaBusqueda = new Date(ahora);

    while (espaciosDisponibles.length < 3 && diasBuscados < 14) {
      const diaSemana = fechaBusqueda.getDay();
      const horario = horariosAtencion.find((h) => h.dia === diaSemana);

      if (horario) {
        // Revisar cada hora del día
        for (let hora = horario.inicio; hora < horario.fin; hora++) {
          const fechaHora = new Date(fechaBusqueda);
          fechaHora.setHours(hora, 0, 0, 0);

          // Verificar si es una hora futura
          if (fechaHora <= ahora) continue;

          // Verificar si NO está ocupada
          const estaOcupada = citasOcupadas.some((cita) => {
            return fechaHora >= cita.inicio && fechaHora < cita.fin;
          });

          if (!estaOcupada) {
            espaciosDisponibles.push({
              fecha: new Date(fechaHora),
              hora: `${hora.toString().padStart(2, "0")}:00`,
            });

            if (espaciosDisponibles.length >= 3) break;
          }
        }
      }

      fechaBusqueda.setDate(fechaBusqueda.getDate() + 1);
      diasBuscados++;
    }

    // Formatear respuesta
    if (espaciosDisponibles.length === 0) {
      return "😅 Lo siento, no encontré espacios disponibles en los próximos días. Te recomiendo llamar al 2286-6263 para consultar disponibilidad.";
    }

    let respuesta = "📅 Aquí están las próximas citas disponibles:\n\n";
    espaciosDisponibles.forEach((espacio, index) => {
      const fecha = espacio.fecha.toLocaleDateString("es-CR", {
        weekday: "long",
        day: "numeric",
        month: "long",
      });
      respuesta += `${index + 1}. ${
        fecha.charAt(0).toUpperCase() + fecha.slice(1)
      } a las ${espacio.hora}\n`;
    });

    respuesta +=
      "\n💡 ¿Te gustaría que te ayude a agendar una de estas citas? Llama al 2286-6263 o usa nuestro sistema en línea.";

    return respuesta;
  };

  const obtenerRespuesta = (mensaje: string): string => {
    const mensajeNormalizado = mensaje.toLowerCase().trim();

    // Detectar consultas sobre citas disponibles
    if (
      mensajeNormalizado.includes("proxima") ||
      mensajeNormalizado.includes("próxima") ||
      mensajeNormalizado.includes("disponible") ||
      mensajeNormalizado.includes("disponibilidad") ||
      mensajeNormalizado.includes("espacio") ||
      (mensajeNormalizado.includes("cuando") &&
        mensajeNormalizado.includes("cita")) ||
      mensajeNormalizado.includes("agenda") ||
      mensajeNormalizado.includes("agendar")
    ) {
      return obtenerProximasCitasDisponibles();
    }

    // Buscar coincidencias en las palabras clave
    for (const [clave, respuesta] of Object.entries(respuestasPredefinidas)) {
      if (mensajeNormalizado.includes(clave)) {
        return respuesta;
      }
    }

    // Respuesta por defecto
    return "🤔 Interesante pregunta. Actualmente estoy en modo presentación, pero pronto podré ayudarte mejor. Por ahora, puedo darte información sobre:\n\n• Horarios\n• Servicios\n• Citas\n• Ubicación\n• Emergencias\n\n¿Sobre cuál te gustaría saber?";
  };

  const handleEnviarMensaje = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMensaje.trim()) return;

    // Agregar mensaje del usuario
    const nuevoMensajeUsuario: Mensaje = {
      id: Date.now().toString(),
      texto: inputMensaje,
      esUsuario: true,
      timestamp: new Date(),
    };

    setMensajes((prev) => [...prev, nuevoMensajeUsuario]);
    setInputMensaje("");
    setEscribiendo(true);

    // Simular tiempo de respuesta
    setTimeout(() => {
      const respuesta = obtenerRespuesta(inputMensaje);
      const nuevoMensajeBot: Mensaje = {
        id: (Date.now() + 1).toString(),
        texto: respuesta,
        esUsuario: false,
        timestamp: new Date(),
      };
      setMensajes((prev) => [...prev, nuevoMensajeBot]);
      setEscribiendo(false);
    }, 1000);
  };

  const toggleChat = () => {
    if (isMinimized) {
      setIsMinimized(false);
    } else {
      setIsOpen(!isOpen);
      if (!isOpen) {
        setIsMinimized(false);
      }
    }
  };

  const handleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const obtenerUltimoMensaje = (): string => {
    if (mensajes.length === 0) return "Inicia una conversación";
    const ultimo = mensajes[mensajes.length - 1];
    const preview = ultimo.texto.substring(0, 35);
    return preview.length < ultimo.texto.length ? `${preview}...` : preview;
  };

  return (
    <>
      {/* Botón flotante */}
      <motion.button
        onClick={toggleChat}
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -180, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 180, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 180, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -180, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <MessageCircle className="w-6 h-6" />
              {/* Indicador de nuevo mensaje */}
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Ventana del chat */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              height: isMinimized ? "auto" : "600px",
            }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ duration: 0.3, type: "spring" }}
            className="fixed bottom-24 right-6 z-40 w-96 bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center overflow-hidden">
                    {configuracion.avatarUrl ? (
                      <img
                        src={configuracion.avatarUrl}
                        alt={configuracion.nombre}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // Si la imagen no carga, mostrar emoji como fallback
                          e.currentTarget.style.display = "none";
                          e.currentTarget.parentElement!.innerHTML = `<span class="text-2xl">${configuracion.emoji}</span>`;
                        }}
                      />
                    ) : (
                      <span className="text-2xl">{configuracion.emoji}</span>
                    )}
                  </div>
                  <span
                    className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                      configuracion.estado === "en_linea"
                        ? "bg-green-400"
                        : configuracion.estado === "ocupado"
                        ? "bg-yellow-400"
                        : "bg-gray-400"
                    }`}
                  ></span>
                </div>
                <div>
                  <h3 className="font-bold text-lg">{configuracion.nombre}</h3>
                  <p className="text-xs text-blue-100">
                    {configuracion.estado === "en_linea"
                      ? "Asistente Virtual • En línea"
                      : configuracion.estado === "ocupado"
                      ? "Asistente Virtual • Ocupado"
                      : "Asistente Virtual • Ausente"}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleMinimize}
                  className="hover:bg-white/20 p-2 rounded-lg transition-colors"
                  title={isMinimized ? "Expandir" : "Minimizar"}
                >
                  {isMinimized ? (
                    <Maximize2 className="w-4 h-4" />
                  ) : (
                    <Minimize2 className="w-4 h-4" />
                  )}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="hover:bg-white/20 p-2 rounded-lg transition-colors"
                  title="Cerrar"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Vista minimizada mejorada */}
            {isMinimized ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-4 bg-gradient-to-br from-blue-50 to-white border-t border-blue-100"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-xs text-gray-500 font-medium mb-1">
                      Conversación con {configuracion.nombre}
                    </p>
                    <p className="text-sm text-gray-700 truncate pr-2">
                      {obtenerUltimoMensaje()}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="inline-block w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                      <span className="text-xs text-gray-500">
                        {mensajes.length} mensaje
                        {mensajes.length !== 1 ? "s" : ""}
                      </span>
                      {escribiendo && (
                        <span className="text-xs text-blue-600 font-medium animate-pulse">
                          • Escribiendo...
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleMinimize}
                      className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition-colors shadow-md"
                      title="Expandir chat"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <>
                {/* Mensajes */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                  {mensajes.map((mensaje) => (
                    <motion.div
                      key={mensaje.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex ${
                        mensaje.esUsuario ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[80%] p-3 rounded-2xl ${
                          mensaje.esUsuario
                            ? "bg-blue-500 text-white rounded-br-none"
                            : "bg-white text-gray-800 rounded-bl-none shadow-md"
                        }`}
                      >
                        <p className="text-sm whitespace-pre-line">
                          {mensaje.texto}
                        </p>
                        <span
                          className={`text-xs mt-1 block ${
                            mensaje.esUsuario
                              ? "text-blue-100"
                              : "text-gray-400"
                          }`}
                        >
                          {mensaje.timestamp.toLocaleTimeString("es-CR", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                    </motion.div>
                  ))}

                  {/* Indicador de escribiendo */}
                  {escribiendo && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-start"
                    >
                      <div className="bg-white text-gray-800 p-3 rounded-2xl rounded-bl-none shadow-md">
                        <div className="flex gap-1">
                          <motion.span
                            className="w-2 h-2 bg-gray-400 rounded-full"
                            animate={{ y: [0, -5, 0] }}
                            transition={{
                              duration: 0.6,
                              repeat: Infinity,
                              delay: 0,
                            }}
                          />
                          <motion.span
                            className="w-2 h-2 bg-gray-400 rounded-full"
                            animate={{ y: [0, -5, 0] }}
                            transition={{
                              duration: 0.6,
                              repeat: Infinity,
                              delay: 0.2,
                            }}
                          />
                          <motion.span
                            className="w-2 h-2 bg-gray-400 rounded-full"
                            animate={{ y: [0, -5, 0] }}
                            transition={{
                              duration: 0.6,
                              repeat: Infinity,
                              delay: 0.4,
                            }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                  <div ref={mensajesEndRef} />
                </div>

                {/* Input */}
                <form
                  onSubmit={handleEnviarMensaje}
                  className="p-4 bg-white border-t border-gray-200"
                >
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={inputMensaje}
                      onChange={(e) => setInputMensaje(e.target.value)}
                      placeholder="Escribe tu mensaje..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                    />
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={!inputMensaje.trim()}
                    >
                      <Send className="w-5 h-5" />
                    </motion.button>
                  </div>
                  <p className="text-xs text-gray-400 mt-2 text-center">
                    {configuracion.modoDemo
                      ? "🎭 Modo Presentación • Respuestas básicas"
                      : "🤖 IA Conectada"}
                  </p>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
