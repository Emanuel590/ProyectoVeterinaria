import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Minimize2, Maximize2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../modules/moduloLogin/components/AuthContext";
import {
  buildSystemPrompt,
  callChat,
  calcularSlots,
  cargarFeriadosCR,
  obtenerFechaCR,
  parsearRespuesta,
  vetApi,
  type MensajeLLM,
  type ServicioVet,
  type SlotDisponible,
  type EspecieBot,
  type MascotaBot,
  type OpcionBoton,
  type BotParsed,
} from "../services/chatbotService";

interface Mensaje {
  id: string;
  texto: string;
  esUsuario: boolean;
  timestamp: Date;
  botones?: OpcionBoton[];
  tipo?: "texto" | "error" | "exito";
}

const crearMensajeInicial = (nombre?: string): Mensaje => ({
  id: "welcome",
  texto: nombre
    ? `¡Hola, ${nombre}! 🐾 Soy Roky, tu asistente virtual de la Veterinaria Drs. Villalobos.\n\n¿En qué puedo ayudarte hoy? Puedo informarte sobre nuestros horarios, servicios, ubicación o ayudarte a agendar una cita. 😊`
    : "¡Hola! 🐾 Soy Roky, tu asistente virtual de la Veterinaria Drs. Villalobos.\n\n¿En qué puedo ayudarte hoy? Puedo informarte sobre nuestros horarios, servicios, ubicación o ayudarte a agendar una cita. 😊",
  esUsuario: false,
  timestamp: new Date(),
  botones: [
    { id: "q_horario", texto: "⏰ Horarios de atención", valor: "q_horario" },
    { id: "q_cita", texto: "📅 Agendar una cita", valor: "q_cita" },
    { id: "q_servicios", texto: "🔧 Ver servicios", valor: "q_servicios" },
    { id: "q_ubicacion", texto: "📍 Ubicación", valor: "q_ubicacion" },
  ],
});

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [mensajes, setMensajes] = useState<Mensaje[]>([crearMensajeInicial()]);
  const [inputMensaje, setInputMensaje] = useState("");
  const [escribiendo, setEscribiendo] = useState(false);
  const [historialGemini, setHistorialGemini] = useState<MensajeLLM[]>([]);
  const [servicios, setServicios] = useState<ServicioVet[]>([]);
  const [slots, setSlots] = useState<SlotDisponible[]>([]);
  const [especies, setEspecies] = useState<EspecieBot[]>([]);
  const [mascotas, setMascotas] = useState<MascotaBot[]>([]);
  const [cargandoDatos, setCargandoDatos] = useState(false);

  const mensajesEndRef = useRef<HTMLDivElement>(null);
  const pendingRetomar = useRef(false);
  const prevUsuarioIDRef = useRef<string | undefined>(undefined);
  // Evita primar el historial más de una vez por usuario/sesión de chat
  const autoPrimedForRef = useRef<string | undefined>(undefined);
  const { usuario } = useAuth();
  const navigate = useNavigate();

  const scrollToBottom = (instant = false) => {
    mensajesEndRef.current?.scrollIntoView({
      behavior: instant ? "instant" : "smooth",
    });
  };

  // Scroll suave cuando llega un mensaje nuevo
  useEffect(() => {
    if (isOpen) scrollToBottom();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mensajes]);

  // Scroll instantáneo al abrir el chat (sin animación para que no se vea el salto)
  useEffect(() => {
    if (isOpen) scrollToBottom(true);
  }, [isOpen]);

  // Cargar datos reales del backend cuando se abre el chat
  useEffect(() => {
    if (!isOpen || cargandoDatos) return;
    const cargarDatos = async () => {
      setCargandoDatos(true);
      try {
        const añoActual = obtenerFechaCR().getFullYear();
        const [backendResults] = await Promise.all([
          Promise.all([
            vetApi.obtenerServicios(),
            vetApi.obtenerCitasPendientes(),
            vetApi.obtenerEspecies(),
          ]),
          cargarFeriadosCR(añoActual),
          cargarFeriadosCR(añoActual + 1),
        ]);
        const [servs, pendientes, esps] = backendResults;
        setServicios(servs);
        setSlots(calcularSlots(pendientes));
        setEspecies(esps);
      } catch {
        // Si falla, el system prompt usará los fallback internos
      } finally {
        setCargandoDatos(false);
      }
    };
    cargarDatos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // Cargar mascotas cuando hay usuario autenticado
  useEffect(() => {
    if (!isOpen || !usuario?.userID) return;
    vetApi
      .obtenerMascotasUsuario(usuario.userID)
      .then(setMascotas)
      .catch(() => setMascotas([]));
  }, [isOpen, usuario?.userID]);

  // Primar el historial de Gemini con el contexto de autenticación cuando el chat
  // abre con un usuario ya logueado (ej. recarga de página con sesión activa).
  // Sin esto, Gemini no tiene evidencia en la conversación de que el usuario
  // está autenticado y puede ignorar o dudar del system prompt.
  useEffect(() => {
    if (!isOpen || !usuario?.userID) return;
    if (autoPrimedForRef.current === usuario.userID) return;
    // Solo primar si el historial está vacío (no se ha conversado aún)
    setHistorialGemini((prev) => {
      if (prev.length > 0) return prev;
      autoPrimedForRef.current = usuario.userID;
      return [
        {
          role: "assistant" as const,
          content: `[CONTEXTO DEL SISTEMA] El usuario ${usuario.nombre} está correctamente autenticado (userID: ${usuario.userID}). La sesión fue restaurada desde las credenciales guardadas.`,
        },
      ];
    });
  }, [isOpen, usuario?.userID, usuario?.nombre]);

  // Actualizar saludo inicial cuando el chat se abre o cuando cambia el usuario.
  // Usando isOpen como disparador garantiza que el nombre correcto se muestre
  // sin importar si el auth cargó antes o después del primer render (cookie async).
  useEffect(() => {
    if (!isOpen) return;
    setMensajes((prev) => {
      if (prev.length === 1 && prev[0].id === "welcome") {
        return [crearMensajeInicial(usuario?.nombre)];
      }
      return prev;
    });
  }, [isOpen, usuario?.nombre]);

  // Detectar inicio de sesión post-navegación y retomar flujo
  useEffect(() => {
    const curr = usuario?.userID;
    const prev = prevUsuarioIDRef.current;
    prevUsuarioIDRef.current = curr;
    if (!prev && curr && pendingRetomar.current) {
      pendingRetomar.current = false;
      setIsOpen(true);
      const nombre = usuario?.nombre ?? "usuario";
      setHistorialGemini((h) => [
        ...h,
        {
          role: "assistant" as const,
          content: `Sistema: El usuario ${nombre} acaba de iniciar sesión y regresó al chat.`,
        },
      ]);
      setMensajes((m) => [
        ...m,
        {
          id: Date.now().toString(),
          texto: `¡Bienvenido/a de regreso, ${nombre}! 🎉 Ya estás autenticado/a. ¿Continuamos con lo que estábamos?`,
          esUsuario: false,
          timestamp: new Date(),
          botones: [
            {
              id: "q_continuar",
              texto: "✅ Sí, continuar el proceso",
              valor: "q_continuar",
            },
            {
              id: "q_cita_nueva",
              texto: "📅 Agendar una cita",
              valor: "Quiero agendar una cita",
            },
          ],
        },
      ]);
    }
  }, [usuario?.userID, usuario?.nombre]);

  // Construir el system prompt con datos actuales
  const buildContexto = useCallback(() => {
    return buildSystemPrompt({
      usuarioNombre: usuario?.nombre,
      usuarioEmail: usuario?.correo,
      usuarioID: usuario?.userID,
      slots,
      servicios,
      especies,
      mascotas: mascotas.length > 0 ? mascotas : undefined,
      historialLen: historialGemini.length,
    });
  }, [usuario, slots, servicios, especies, mascotas, historialGemini.length]);

  // Ejecutar la creación real de la cita cuando Gemini la solicita
  const ejecutarCrearCita = async (
    accion: NonNullable<BotParsed["accionCrearCita"]>,
  ) => {
    if (!usuario?.userID || accion.userID === "NO_AUTH") {
      agregarMensajeBot(
        "⚠️ Para agendar la cita necesitas iniciar sesión primero.",
        [
          { id: "ir_login", texto: "🔑 Iniciar Sesión", valor: "ir_login" },
          { id: "ir_registro", texto: "📝 Registrarse", valor: "ir_registro" },
        ],
      );
      return;
    }

    setEscribiendo(true);
    try {
      const ok = await vetApi.crearCita({
        userID: accion.userID,
        servicioID: accion.servicioID,
        fecha: accion.fechaISO,
        mascotaID: accion.mascotaID,
        // Deriva el especieID desde los datos de la mascota para evitar FK violation
        tipo:
          mascotas.find((m) => m.mascotaID === accion.mascotaID)?.especieID ??
          accion.tipo,
        estadoID: 3,
      });

      if (ok) {
        // Refrescar slots después de crear la cita
        const pendientes = await vetApi.obtenerCitasPendientes();
        setSlots(calcularSlots(pendientes));

        agregarMensajeBot(
          "✅ ¡Tu cita ha sido agendada exitosamente! 🎉\n\nPuedes ver el detalle y gestionar tus citas desde la sección correspondiente. ¿Necesitas algo más?",
          [{ id: "ir_citas", texto: "📅 Ver Mis Citas", valor: "ir_citas" }],
        );

        // Añadir confirmación al historial de IA
        setHistorialGemini((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "La cita fue agendada exitosamente.",
          },
        ]);
      } else {
        agregarMensajeBot(
          "❌ Hubo un problema al agendar la cita. Por favor intenta de nuevo o llama al 2286-6263.",
          [],
        );
      }
    } catch {
      agregarMensajeBot(
        "❌ Error al conectar con el sistema. Por favor llama al 2286-6263.",
        [],
      );
    } finally {
      setEscribiendo(false);
    }
  };

  // Registrar mascota rápida solicitada por Gemini
  const ejecutarRegistrarMascota = async (
    accion: NonNullable<BotParsed["accionRegistrarMascota"]>,
  ): Promise<string | null> => {
    if (!usuario?.userID) return null;
    setEscribiendo(true);
    try {
      const nuevaMascota = await vetApi.registrarMascotaRapida(
        usuario.userID,
        accion.nombre,
        accion.especieID,
      );
      if (nuevaMascota) {
        const updatedMascotas = await vetApi.obtenerMascotasUsuario(
          usuario.userID,
        );
        setMascotas(updatedMascotas);
        agregarMensajeBot(
          `✅ ¡Mascota "${accion.nombre}" registrada! 🐾 Continuamos con la cita.`,
          [],
        );
        setHistorialGemini((prev) => [
          ...prev,
          {
            role: "assistant",
            content: `Mascota ${accion.nombre} registrada exitosamente con mascotaID: ${nuevaMascota.mascotaID}.`,
          },
        ]);
        return nuevaMascota.mascotaID;
      } else {
        agregarMensajeBot(
          "❌ No pude registrar la mascota. Puedes intentarlo de nuevo o llamar al 2286-6263.",
          [],
        );
        return null;
      }
    } catch {
      agregarMensajeBot(
        "❌ Error al registrar la mascota. Por favor llama al 2286-6263.",
        [],
      );
      return null;
    } finally {
      setEscribiendo(false);
    }
  };

  const agregarMensajeBot = (texto: string, botones: OpcionBoton[] = []) => {
    setMensajes((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        texto,
        esUsuario: false,
        timestamp: new Date(),
        botones,
      },
    ]);
  };

  // Enviar mensaje al bot (puede ser texto libre o desde botón)
  // esInterno=true: selecciones de mascota/servicio/slot — no se registran en analytics
  const handleEnviarMensaje = async (
    textoOverride?: string,
    esInterno = false,
  ) => {
    const textoRaw = textoOverride ?? inputMensaje;
    const texto = textoRaw.trim();
    if (!texto || escribiendo) return;

    // Mapear acciones de botones de inicio rápido a texto legible
    const textosRapidos: Record<string, string> = {
      q_horario: "¿Cuál es el horario de atención?",
      q_cita: "Quiero agendar una cita",
      q_cita_bot: "Quiero agendar la cita aquí con Roky",
      q_servicios: "¿Qué servicios ofrecen?",
      q_ubicacion: "¿Dónde están ubicados?",
      q_continuar:
        "Ya inicié sesión, por favor continúa el proceso que teníamos pendiente.",
      q_urgencia: "¿Cómo funciona la atención de urgencias?",
      q_nueva_mascota: "Quiero registrar una nueva mascota para la cita",
    };
    const textoFinal = textosRapidos[texto] ?? texto;

    // Agregar mensaje del usuario a la UI
    setMensajes((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        texto: textoFinal,
        esUsuario: true,
        timestamp: new Date(),
      },
    ]);
    setInputMensaje("");
    setEscribiendo(true);

    const nuevoHistorial: MensajeLLM[] = [
      ...historialGemini.slice(-20),
      { role: "user", content: textoFinal },
    ];
    setHistorialGemini(nuevoHistorial);

    try {
      const systemPrompt = buildContexto();
      const respuestaRaw = await callChat(nuevoHistorial, systemPrompt);
      const {
        texto: textoLimpio,
        botones,
        noRespondida,
        accionCrearCita,
        accionRegistrarMascota,
      } = parsearRespuesta(respuestaRaw);

      // Actualizar historial con la respuesta real de IA
      setHistorialGemini((prev) => [
        ...prev,
        { role: "assistant", content: respuestaRaw },
      ]);

      agregarMensajeBot(textoLimpio, botones);

      // Registrar analytics solo para preguntas reales del usuario (no selecciones internas)
      if (!esInterno) {
        vetApi.registrarPreguntaBot({
          userID: usuario?.userID,
          pregunta: textoFinal,
          respondida: !noRespondida,
        });
      }

      // Si Gemini pidió registrar una mascota rápida, ejecutarlo
      let idNuevaMascota: string | null = null;
      if (accionRegistrarMascota) {
        idNuevaMascota = await ejecutarRegistrarMascota(accionRegistrarMascota);
      }

      // Si Gemini pidió crear una cita, ejecutarla
      if (accionCrearCita) {
        if (accionCrearCita.mascotaID === "nueva") {
          // Solo continúa si la mascota fue registrada exitosamente
          if (idNuevaMascota) {
            await ejecutarCrearCita({
              ...accionCrearCita,
              mascotaID: idNuevaMascota,
            });
          }
        } else {
          await ejecutarCrearCita(accionCrearCita);
        }
      }
    } catch (error) {
      const msg = error instanceof Error ? error.message : "Error desconocido";
      agregarMensajeBot(
        `❌ Lo siento, tuve un problema al procesar tu mensaje. Por favor intenta de nuevo o llama al 2286-6263.\n\n_${msg}_`,
        [],
      );
    } finally {
      setEscribiendo(false);
    }
  };

  // Manejar clic en botones de respuesta rápida
  const handleOpcionClick = async (opcion: OpcionBoton) => {
    const v = opcion.valor;

    // Navegación interna
    if (v === "ir_login") {
      pendingRetomar.current = historialGemini.length > 1;
      setIsOpen(false);
      navigate("/login");
      return;
    }
    if (v === "ir_registro") {
      pendingRetomar.current = historialGemini.length > 1;
      setIsOpen(false);
      navigate("/registro");
      return;
    }
    if (v === "ir_citas") {
      setIsOpen(false);
      navigate("/mis-citas");
      return;
    }
    if (v === "ir_perfil" || v === "q_nueva_mascota") {
      setIsOpen(false);
      navigate("/perfil");
      return;
    }

    // Botones externos (WhatsApp, teléfono, link)
    if (opcion.url) {
      window.open(opcion.url, "_blank", "noopener,noreferrer");
      return;
    }

    // Selección de mascota registrada → enviar al chat
    if (v.startsWith("pet_")) {
      const mascotaID = v.substring(4);
      const mascota = mascotas.find((m) => m.mascotaID === mascotaID);
      if (mascota) {
        const especieID =
          mascota.especieID ??
          especies.find(
            (e) =>
              e.nombre.toLowerCase() === mascota.nombreEspecie?.toLowerCase(),
          )?.especieID ??
          0;
        await handleEnviarMensaje(
          `Selecciono mi mascota: ${mascota.nombre} (${mascota.nombreEspecie ?? "tipo desconocido"}, especieID: ${especieID}, mascotaID: ${mascotaID})`,
          true,
        );
      }
      return;
    }

    // Selección de servicio → enviar al chat
    if (v.startsWith("srv_")) {
      const srvID = parseInt(v.substring(4));
      const srv = servicios.find((s) => s.servicioID === srvID);
      await handleEnviarMensaje(
        `Selecciono el servicio: ${srv?.nombre ?? v} (servicioID: ${srvID})`,
        true,
      );
      return;
    }

    // Selección de slot → enviar al chat
    if (v.startsWith("slot_")) {
      const fechaISO = v.substring(5);
      const slot = slots.find((s) => s.fechaISO === fechaISO);
      await handleEnviarMensaje(
        `Selecciono el horario: ${slot?.fechaLabel ?? fechaISO} (fecha: ${fechaISO})`,
        true,
      );
      return;
    }

    // Botón de pregunta rápida o genérico → enviar su texto como mensaje
    await handleEnviarMensaje(v);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await handleEnviarMensaje();
  };

  const toggleChat = () => {
    if (isMinimized) {
      setIsMinimized(false);
      return;
    }
    setIsOpen((o) => !o);
    if (!isOpen) setIsMinimized(false);
  };

  const obtenerUltimoMensaje = (): string => {
    if (mensajes.length === 0) return "Inicia una conversación";
    const ultimo = mensajes[mensajes.length - 1];
    const preview = ultimo.texto.substring(0, 40);
    return preview.length < ultimo.texto.length ? `${preview}...` : preview;
  };

  return (
    <>
      {/* Botón flotante */}
      <motion.button
        onClick={toggleChat}
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        aria-label="Abrir chat con Roky"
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
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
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
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4 text-white flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center overflow-hidden">
                    <img
                      src="/images/roky-avatar.png"
                      alt="Roky"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        e.currentTarget.parentElement!.innerHTML = `<span class="text-2xl">🐕</span>`;
                      }}
                    />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white bg-green-400" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Roky</h3>
                  <p className="text-xs text-blue-100">
                    {cargandoDatos
                      ? "Cargando datos..."
                      : "Asistente Virtual • En línea"}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsMinimized((m) => !m)}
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

            {/* Vista minimizada */}
            {isMinimized ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-4 bg-gradient-to-br from-blue-50 to-white border-t border-blue-100"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-xs text-gray-500 font-medium mb-1">
                      Conversación con Roky
                    </p>
                    <p className="text-sm text-gray-700 truncate pr-2">
                      {obtenerUltimoMensaje()}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="inline-block w-2 h-2 bg-green-400 rounded-full animate-pulse" />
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
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsMinimized(false)}
                    className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition-colors shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <>
                {/* Área de mensajes */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                  {mensajes.map((mensaje) => (
                    <motion.div
                      key={mensaje.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex ${mensaje.esUsuario ? "justify-end" : "justify-start"}`}
                    >
                      <div className="max-w-[85%]">
                        <div
                          className={`p-3 rounded-2xl ${
                            mensaje.esUsuario
                              ? "bg-blue-500 text-white rounded-br-none"
                              : mensaje.tipo === "error"
                                ? "bg-red-50 text-red-800 rounded-bl-none shadow-md border border-red-100"
                                : "bg-white text-gray-800 rounded-bl-none shadow-md"
                          }`}
                        >
                          <p className="text-sm whitespace-pre-line">
                            {mensaje.texto}
                          </p>
                          <span
                            className={`text-xs mt-1 block ${mensaje.esUsuario ? "text-blue-100" : "text-gray-400"}`}
                          >
                            {mensaje.timestamp.toLocaleTimeString("es-CR", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>

                        {/* Botones de opciones rápidas */}
                        {!mensaje.esUsuario &&
                          mensaje.botones &&
                          mensaje.botones.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-2">
                              {mensaje.botones.map((btn) => (
                                <button
                                  key={btn.id}
                                  onClick={() => handleOpcionClick(btn)}
                                  disabled={escribiendo}
                                  className={`text-xs border rounded-full px-3 py-1.5 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed ${
                                    btn.valor.startsWith("wa_")
                                      ? "bg-green-500 hover:bg-green-600 text-white border-green-500"
                                      : btn.valor.startsWith("tel_")
                                        ? "bg-blue-600 hover:bg-blue-700 text-white border-blue-600"
                                        : "bg-white hover:bg-blue-50 text-blue-700 border-blue-200"
                                  }`}
                                >
                                  {btn.texto}
                                </button>
                              ))}
                            </div>
                          )}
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
                        <div className="flex gap-1 items-center">
                          {[0, 0.2, 0.4].map((delay, i) => (
                            <motion.span
                              key={i}
                              className="w-2 h-2 bg-gray-400 rounded-full"
                              animate={{ y: [0, -5, 0] }}
                              transition={{
                                duration: 0.6,
                                repeat: Infinity,
                                delay,
                              }}
                            />
                          ))}
                          <span className="text-xs text-gray-400 ml-1">
                            Roky está escribiendo...
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                  <div ref={mensajesEndRef} />
                </div>

                {/* Input */}
                <form
                  onSubmit={handleSubmit}
                  className="p-4 bg-white border-t border-gray-200 flex-shrink-0"
                >
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={inputMensaje}
                      onChange={(e) => setInputMensaje(e.target.value)}
                      placeholder="Escribe tu mensaje..."
                      disabled={escribiendo}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all disabled:opacity-50 text-sm"
                    />
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      disabled={!inputMensaje.trim() || escribiendo}
                      className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send className="w-5 h-5" />
                    </motion.button>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-2 text-center">
                    Impulsado por Gemini AI · Veterinaria Drs. Villalobos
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
