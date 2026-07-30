import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../modules/moduloLogin/components/AuthContext";
import {
  buildSystemPrompt, callChat, calcularSlots, cargarFeriadosCR,
  obtenerFechaCR, parsearRespuesta, vetApi, RateLimitError,
  type MensajeLLM, type ServicioVet, type SlotDisponible,
  type EspecieBot, type MascotaBot, type OpcionBoton, type BotParsed,
} from "../../services/chatbot";

export interface Mensaje {
  id: string;
  texto: string;
  esUsuario: boolean;
  timestamp: Date;
  botones?: OpcionBoton[];
  tipo?: "texto" | "error" | "exito";
}

const TEXTOS_RAPIDOS: Record<string, string> = {
  q_horario: "¿Cuál es el horario de atención?",
  q_cita: "Quiero agendar una cita",
  q_cita_bot: "Quiero agendar la cita aquí con Roky",
  q_servicios: "¿Qué servicios ofrecen?",
  q_ubicacion: "¿Dónde están ubicados?",
  q_continuar: "Ya inicié sesión, por favor continúa el proceso que teníamos pendiente.",
  q_urgencia: "¿Cómo funciona la atención de urgencias?",
  q_nueva_mascota: "Quiero registrar una nueva mascota para la cita",
};

const BOTONES_BIENVENIDA: OpcionBoton[] = [
  { id: "q_horario",   texto: "Horarios de atención", valor: "q_horario" },
  { id: "q_cita",      texto: "Agendar una cita",     valor: "q_cita" },
  { id: "q_servicios", texto: "Ver servicios",         valor: "q_servicios" },
  { id: "q_ubicacion", texto: "Ubicación",             valor: "q_ubicacion" },
];

const crearMensajeBienvenida = (nombre?: string): Mensaje => ({
  id: "welcome",
  texto: nombre
    ? `¡Hola, ${nombre}! Soy Roky, tu asistente virtual de la Veterinaria Drs. Villalobos.\n\n¿En qué puedo ayudarte hoy?`
    : "¡Hola! Soy Roky, tu asistente virtual de la Veterinaria Drs. Villalobos.\n\n¿En qué puedo ayudarte hoy?",
  esUsuario: false,
  timestamp: new Date(),
  botones: BOTONES_BIENVENIDA,
});

export function useChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [mensajes, setMensajes] = useState<Mensaje[]>([crearMensajeBienvenida()]);
  const [inputMensaje, setInputMensaje] = useState("");
  const [escribiendo, setEscribiendo] = useState(false);
  const [historial, setHistorial] = useState<MensajeLLM[]>([]);
  const [servicios, setServicios] = useState<ServicioVet[]>([]);
  const [slots, setSlots] = useState<SlotDisponible[]>([]);
  const [especies, setEspecies] = useState<EspecieBot[]>([]);
  const [mascotas, setMascotas] = useState<MascotaBot[]>([]);
  const [cargandoDatos, setCargandoDatos] = useState(false);
  const [rateLimitAlcanzado, setRateLimitAlcanzado] = useState(false);

  const mensajesEndRef = useRef<HTMLDivElement>(null);
  const pendingRetomar = useRef(false);
  const prevUsuarioIDRef = useRef<string | undefined>(undefined);
  const autoPrimedForRef = useRef<string | undefined>(undefined);

  const { usuario } = useAuth();
  const navigate = useNavigate();

  const scrollToBottom = (instant = false) =>
    mensajesEndRef.current?.scrollIntoView({ behavior: instant ? "instant" : "smooth" });

  useEffect(() => { if (isOpen) scrollToBottom(); }, [mensajes]);
  useEffect(() => { if (isOpen) scrollToBottom(true); }, [isOpen]);

  // Carga inicial de datos del backend al abrir el chat
  useEffect(() => {
    if (!isOpen || cargandoDatos) return;
    const cargar = async () => {
      setCargandoDatos(true);
      try {
        const añoActual = obtenerFechaCR().getFullYear();
        const [[servs, pendientes, esps]] = await Promise.all([
          Promise.all([vetApi.obtenerServicios(), vetApi.obtenerCitasPendientes(), vetApi.obtenerEspecies()]),
          cargarFeriadosCR(añoActual),
          cargarFeriadosCR(añoActual + 1),
        ]);
        setServicios(servs);
        setSlots(calcularSlots(pendientes, 4));
        setEspecies(esps);
      } catch { /* usa fallbacks del prompt */ }
      finally { setCargandoDatos(false); }
    };
    cargar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !usuario?.userID) return;
    vetApi.obtenerMascotasUsuario(usuario.userID).then(setMascotas).catch(() => setMascotas([]));
  }, [isOpen, usuario?.userID]);

  // Primar el historial con contexto de autenticación al abrir con sesión activa
  useEffect(() => {
    if (!isOpen || !usuario?.userID) return;
    if (autoPrimedForRef.current === usuario.userID) return;
    setHistorial((prev) => {
      if (prev.length > 0) return prev;
      autoPrimedForRef.current = usuario.userID;
      return [{
        role: "assistant" as const,
        content: `[SYS] Auth: ${usuario.nombre} (${usuario.userID})`,
      }];
    });
  }, [isOpen, usuario?.userID, usuario?.nombre]);

  // Actualizar saludo inicial con el nombre del usuario
  useEffect(() => {
    if (!isOpen) return;
    setMensajes((prev) => {
      if (prev.length === 1 && prev[0].id === "welcome")
        return [crearMensajeBienvenida(usuario?.nombre)];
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
      setHistorial((h) => [...h, {
        role: "assistant" as const,
        content: `[SYS] ${nombre} acaba de iniciar sesión.`,
      }]);
      setMensajes((m) => [...m, {
        id: Date.now().toString(),
        texto: `¡Bienvenido/a de regreso, ${nombre}! Ya estás autenticado/a. ¿Continuamos con lo que estábamos?`,
        esUsuario: false,
        timestamp: new Date(),
        botones: [
          { id: "q_continuar",  texto: "Sí, continuar",  valor: "q_continuar" },
          { id: "q_cita_nueva", texto: "Agendar una cita", valor: "Quiero agendar una cita" },
        ],
      }]);
    }
  }, [usuario?.userID, usuario?.nombre]);

  const buildContexto = useCallback(() =>
    buildSystemPrompt({
      usuarioNombre: usuario?.nombre,
      usuarioEmail: usuario?.correo,
      usuarioID: usuario?.userID,
      slots, servicios, especies,
      mascotas: mascotas.length > 0 ? mascotas : undefined,
      historialLen: historial.length,
    }),
    [usuario, slots, servicios, especies, mascotas, historial.length]
  );

  const agregarMensajeBot = (texto: string, botones: OpcionBoton[] = []) =>
    setMensajes((prev) => [...prev, {
      id: Date.now().toString(), texto, esUsuario: false, timestamp: new Date(), botones,
    }]);

  const ejecutarCrearCita = async (accion: NonNullable<BotParsed["accionCrearCita"]>) => {
    if (!usuario?.userID || accion.userID === "NO_AUTH") {
      agregarMensajeBot("Para agendar la cita necesitas iniciar sesión primero.", [
        { id: "ir_login",    texto: "Iniciar sesión", valor: "ir_login" },
        { id: "ir_registro", texto: "Registrarse",    valor: "ir_registro" },
      ]);
      return;
    }
    setEscribiendo(true);
    try {
      const ok = await vetApi.crearCita({
        userID: accion.userID,
        servicioID: accion.servicioID,
        fecha: accion.fechaISO,
        mascotaID: accion.mascotaID,
        tipo: mascotas.find((m) => m.mascotaID === accion.mascotaID)?.especieID ?? accion.tipo,
        estadoID: 3,
      });
      if (ok) {
        const pendientes = await vetApi.obtenerCitasPendientes();
        setSlots(calcularSlots(pendientes, 4));
        agregarMensajeBot(
          "Cita agendada correctamente. Puedes ver el detalle y gestionar tus citas desde la sección correspondiente.",
          [{ id: "ir_citas", texto: "Ver Mis Citas", valor: "ir_citas" }],
        );
        setHistorial((prev) => [...prev, { role: "assistant", content: "La cita fue agendada exitosamente." }]);
      } else {
        agregarMensajeBot("Hubo un problema al agendar la cita. Intenta de nuevo o llama al 2286-6263.", []);
      }
    } catch {
      agregarMensajeBot("Error al conectar con el sistema. Por favor llama al 2286-6263.", []);
    } finally { setEscribiendo(false); }
  };

  const ejecutarRegistrarMascota = async (
    accion: NonNullable<BotParsed["accionRegistrarMascota"]>,
  ): Promise<string | null> => {
    if (!usuario?.userID) return null;
    setEscribiendo(true);
    try {
      const nueva = await vetApi.registrarMascotaRapida(usuario.userID, accion.nombre, accion.especieID);
      if (nueva) {
        setMascotas(await vetApi.obtenerMascotasUsuario(usuario.userID));
        agregarMensajeBot(`Mascota "${accion.nombre}" registrada. Continuamos con la cita.`, []);
        setHistorial((prev) => [...prev, {
          role: "assistant",
          content: `[SYS] Mascota ${accion.nombre} registrada (ID:${nueva.mascotaID}).`,
        }]);
        return nueva.mascotaID;
      }
      agregarMensajeBot("No pude registrar la mascota. Puedes intentarlo de nuevo o llamar al 2286-6263.", []);
      return null;
    } catch {
      agregarMensajeBot("Error al registrar la mascota. Por favor llama al 2286-6263.", []);
      return null;
    } finally { setEscribiendo(false); }
  };

  const handleEnviarMensaje = async (textoOverride?: string, esInterno = false) => {
    const texto = (textoOverride ?? inputMensaje).trim();
    if (!texto || escribiendo || rateLimitAlcanzado) return;

    const textoFinal = TEXTOS_RAPIDOS[texto] ?? texto;
    setMensajes((prev) => [...prev, {
      id: Date.now().toString(), texto: textoFinal, esUsuario: true, timestamp: new Date(),
    }]);
    setInputMensaje("");
    setEscribiendo(true);

    const nuevoHistorial: MensajeLLM[] = [...historial.slice(-6), { role: "user", content: textoFinal }];
    setHistorial(nuevoHistorial);

    try {
      const respuestaRaw = await callChat(nuevoHistorial, buildContexto());
      const { texto: textoLimpio, botones, noRespondida, mostrarMascotas, accionCrearCita, accionRegistrarMascota } =
        parsearRespuesta(respuestaRaw);

      // Si el bot pidió [MOSTRAR_MASCOTAS], inyectar botones de mascotas + nueva mascota
      const botonesFinales: OpcionBoton[] = mostrarMascotas && mascotas.length > 0
        ? [
            ...mascotas.map((m) => ({
              id: `pet_${m.mascotaID}`,
              texto: `${m.nombre}${m.nombreEspecie ? ` (${m.nombreEspecie})` : ""}`,
              valor: `pet_${m.mascotaID}`,
            })),
            { id: "q_nueva_mascota", texto: "Registrar nueva mascota", valor: "q_nueva_mascota" },
            ...botones,
          ]
        : botones;

      setHistorial((prev) => [...prev, { role: "assistant", content: respuestaRaw }]);
      agregarMensajeBot(textoLimpio, botonesFinales);

      if (!esInterno)
        vetApi.registrarPreguntaBot({ userID: usuario?.userID, pregunta: textoFinal, respondida: !noRespondida });

      let idNuevaMascota: string | null = null;
      if (accionRegistrarMascota) idNuevaMascota = await ejecutarRegistrarMascota(accionRegistrarMascota);
      if (accionCrearCita) {
        const mascotaId = accionCrearCita.mascotaID === "nueva" ? idNuevaMascota : accionCrearCita.mascotaID;
        if (mascotaId) await ejecutarCrearCita({ ...accionCrearCita, mascotaID: mascotaId });
      }
    } catch (error) {
      if (error instanceof RateLimitError) {
        setRateLimitAlcanzado(true);
        const botonesRateLimit: OpcionBoton[] = error.links.map((l) => ({
          id: l.tipo === "citas" ? "ir_citas" : l.tipo === "registro" ? "ir_registro" : l.tipo,
          texto: l.texto,
          valor: l.tipo === "citas" ? "ir_citas" : l.tipo === "registro" ? "ir_registro" : l.tipo,
          url: l.url.startsWith("/") ? undefined : l.url,
        }));
        agregarMensajeBot(
          `${error.message}\n\nPuedes contactarnos directamente o gestionar tus citas desde aquí:`,
          botonesRateLimit,
        );
      } else {
        agregarMensajeBot(
          "Tuve un problema al procesar tu mensaje. Por favor intenta de nuevo o llama al 2286-6263.",
          [],
        );
      }
    } finally { setEscribiendo(false); }
  };

  const handleOpcionClick = async (opcion: OpcionBoton) => {
    const v = opcion.valor;
    if (v === "ir_login") { pendingRetomar.current = historial.length > 1; setIsOpen(false); navigate("/login"); return; }
    if (v === "ir_registro") { pendingRetomar.current = historial.length > 1; setIsOpen(false); navigate("/registro"); return; }
    if (v === "ir_citas") { setIsOpen(false); navigate("/mis-citas"); return; }
    if (v === "ir_perfil" || v === "q_nueva_mascota") { setIsOpen(false); navigate("/perfil"); return; }
    if (opcion.url) { window.open(opcion.url, "_blank", "noopener,noreferrer"); return; }

    if (v.startsWith("pet_")) {
      const mascotaID = v.substring(4);
      const mascota = mascotas.find((m) => m.mascotaID === mascotaID);
      if (mascota) {
        const especieID =
          mascota.especieID ??
          especies.find((e) => e.nombre.toLowerCase() === mascota.nombreEspecie?.toLowerCase())?.especieID ?? 0;
        await handleEnviarMensaje(
          `Selecciono mi mascota: ${mascota.nombre} (${mascota.nombreEspecie ?? "tipo desconocido"}, especieID: ${especieID}, mascotaID: ${mascotaID})`,
          true,
        );
      }
      return;
    }

    if (v.startsWith("srv_")) {
      const srvID = parseInt(v.substring(4));
      const srv = servicios.find((s) => s.servicioID === srvID);
      await handleEnviarMensaje(`Selecciono el servicio: ${srv?.nombre ?? v} (servicioID: ${srvID})`, true);
      return;
    }

    if (v.startsWith("slot_")) {
      const fechaISO = v.substring(5);
      const slot = slots.find((s) => s.fechaISO === fechaISO);
      await handleEnviarMensaje(`Selecciono el horario: ${slot?.fechaLabel ?? fechaISO} (fecha: ${fechaISO})`, true);
      return;
    }

    await handleEnviarMensaje(v);
  };

  const handleSubmit = async (e: React.FormEvent) => { e.preventDefault(); await handleEnviarMensaje(); };

  const toggleChat = () => {
    if (isMinimized) { setIsMinimized(false); return; }
    setIsOpen((o) => !o);
    if (!isOpen) setIsMinimized(false);
  };

  const obtenerUltimoMensaje = () => {
    if (mensajes.length === 0) return "Inicia una conversación";
    const ultimo = mensajes[mensajes.length - 1];
    const preview = ultimo.texto.substring(0, 40);
    return preview.length < ultimo.texto.length ? `${preview}...` : preview;
  };

  return {
    isOpen, isMinimized, setIsMinimized, setIsOpen,
    mensajes, inputMensaje, setInputMensaje,
    escribiendo, cargandoDatos, rateLimitAlcanzado,
    mensajesEndRef,
    toggleChat, handleSubmit, handleOpcionClick, obtenerUltimoMensaje,
  };
}
