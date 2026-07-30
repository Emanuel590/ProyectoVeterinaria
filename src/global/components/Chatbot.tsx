import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle, X, Send, Minimize2, Maximize2,
  Calendar, Clock, User, LogIn, UserPlus, PhoneCall,
  MessageSquare, Wrench, MapPin, AlertTriangle, Plus,
  PawPrint, CheckCircle2, CalendarCheck2,
  type LucideIcon,
} from "lucide-react";
import { useChatbot } from "./chatbot/useChatbot";
import type { OpcionBoton } from "../services/chatbot";

// ─── Mapeo de ID de botón → ícono Lucide ──────────────────────────
const ICONO_BTN: Record<string, LucideIcon> = {
  ir_citas:       CalendarCheck2,
  ir_perfil:      User,
  ir_login:       LogIn,
  ir_registro:    UserPlus,
  q_horario:      Clock,
  q_cita:         Calendar,
  q_cita_bot:     Calendar,
  q_cita_nueva:   Calendar,
  q_servicios:    Wrench,
  q_ubicacion:    MapPin,
  q_urgencia:     AlertTriangle,
  q_continuar:    CheckCircle2,
  q_nueva_mascota: Plus,
  whatsapp:       MessageSquare,
  telefono:       PhoneCall,
};

function getIconBtn(valor: string): LucideIcon | null {
  if (valor in ICONO_BTN) return ICONO_BTN[valor];
  if (valor.startsWith("wa_"))   return MessageSquare;
  if (valor.startsWith("tel_"))  return PhoneCall;
  if (valor.startsWith("srv_"))  return Wrench;
  if (valor.startsWith("slot_")) return Calendar;
  if (valor.startsWith("pet_"))  return PawPrint;
  return null;
}

// ─── Clase CSS del botón según su tipo ────────────────────────────
const btnClass = (valor: string) =>
  `inline-flex items-center gap-1.5 text-xs border rounded-full px-3 py-1.5 transition-colors shadow-sm
   disabled:opacity-50 disabled:cursor-not-allowed ${
    valor.startsWith("wa_")
      ? "bg-green-500 hover:bg-green-600 text-white border-green-500"
      : valor.startsWith("tel_")
        ? "bg-blue-600 hover:bg-blue-700 text-white border-blue-600"
        : "bg-white hover:bg-blue-50 text-blue-700 border-blue-200"
  }`;

// ─── Indicador de escritura ────────────────────────────────────────
const TypingDots = () => (
  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-start">
    <div className="bg-white text-gray-800 p-3 rounded-2xl rounded-bl-none shadow-md">
      <div className="flex gap-1 items-center">
        {[0, 0.2, 0.4].map((delay, i) => (
          <motion.span
            key={i} className="w-2 h-2 bg-gray-400 rounded-full"
            animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay }}
          />
        ))}
        <span className="text-xs text-gray-400 ml-1">Roky está escribiendo...</span>
      </div>
    </div>
  </motion.div>
);

// ─── Componente principal ──────────────────────────────────────────
const Chatbot = () => {
  const {
    isOpen, isMinimized, setIsMinimized, setIsOpen,
    mensajes, inputMensaje, setInputMensaje,
    escribiendo, cargandoDatos, rateLimitAlcanzado,
    mensajesEndRef,
    toggleChat, handleSubmit, handleOpcionClick, obtenerUltimoMensaje,
  } = useChatbot();

  const renderBotones = (botones: OpcionBoton[]) => (
    <div className="mt-2 flex flex-wrap gap-2">
      {botones.map((btn) => {
        const Icono = getIconBtn(btn.valor);
        return (
          <button
            key={btn.id}
            onClick={() => handleOpcionClick(btn)}
            disabled={escribiendo}
            className={btnClass(btn.valor)}
          >
            {Icono && <Icono className="w-3 h-3 flex-shrink-0" />}
            {btn.texto}
          </button>
        );
      })}
    </div>
  );

  return (
    <>
      {/* Botón flotante */}
      <motion.button
        onClick={toggleChat}
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        aria-label="Abrir chat con Roky"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -180, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 180, opacity: 0 }} transition={{ duration: 0.3 }}>
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 180, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -180, opacity: 0 }} transition={{ duration: 0.3 }} className="relative">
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
            animate={{ opacity: 1, y: 0, scale: 1, height: isMinimized ? "auto" : "600px" }}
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
                      src="/images/roky-avatar.png" alt="Roky"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        e.currentTarget.parentElement!.innerHTML =
                          `<span class="text-blue-500 font-bold text-lg">R</span>`;
                      }}
                    />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white bg-green-400" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Roky</h3>
                  <p className="text-xs text-blue-100">
                    {cargandoDatos ? "Cargando datos..." : "Asistente Virtual · En línea"}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setIsMinimized((m) => !m)} className="hover:bg-white/20 p-2 rounded-lg transition-colors" title={isMinimized ? "Expandir" : "Minimizar"}>
                  {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                </button>
                <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-2 rounded-lg transition-colors" title="Cerrar">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Vista minimizada */}
            {isMinimized ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 bg-gradient-to-br from-blue-50 to-white border-t border-blue-100">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-xs text-gray-500 font-medium mb-1">Conversación con Roky</p>
                    <p className="text-sm text-gray-700 truncate pr-2">{obtenerUltimoMensaje()}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="inline-block w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                      <span className="text-xs text-gray-500">{mensajes.length} mensaje{mensajes.length !== 1 ? "s" : ""}</span>
                      {escribiendo && <span className="text-xs text-blue-600 font-medium animate-pulse">· Escribiendo...</span>}
                    </div>
                  </div>
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => setIsMinimized(false)} className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition-colors shadow-md">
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
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
                      className={`flex ${mensaje.esUsuario ? "justify-end" : "justify-start"}`}
                    >
                      <div className="max-w-[85%]">
                        <div className={`p-3 rounded-2xl ${
                          mensaje.esUsuario
                            ? "bg-blue-500 text-white rounded-br-none"
                            : mensaje.tipo === "error"
                              ? "bg-red-50 text-red-800 rounded-bl-none shadow-md border border-red-100"
                              : "bg-white text-gray-800 rounded-bl-none shadow-md"
                        }`}>
                          <p className="text-sm whitespace-pre-line">{mensaje.texto}</p>
                          <span className={`text-xs mt-1 block ${mensaje.esUsuario ? "text-blue-100" : "text-gray-400"}`}>
                            {mensaje.timestamp.toLocaleTimeString("es-CR", { hour: "2-digit", minute: "2-digit" })}
                          </span>
                        </div>
                        {!mensaje.esUsuario && mensaje.botones && mensaje.botones.length > 0 &&
                          renderBotones(mensaje.botones)}
                      </div>
                    </motion.div>
                  ))}
                  {escribiendo && <TypingDots />}
                  <div ref={mensajesEndRef} />
                </div>

                {/* Input */}
                <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-gray-200 flex-shrink-0">
                  {rateLimitAlcanzado ? (
                    <p className="text-xs text-center text-amber-600 bg-amber-50 rounded-lg px-3 py-2">
                      Límite diario alcanzado. Usa los botones de contacto de arriba.
                    </p>
                  ) : (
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
                        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                        disabled={!inputMensaje.trim() || escribiendo}
                        className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Send className="w-5 h-5" />
                      </motion.button>
                    </div>
                  )}
                  <p className="text-[10px] text-gray-400 mt-2 text-center">
                    Impulsado por Groq AI · Veterinaria Drs. Villalobos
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
