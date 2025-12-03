# Módulo de Chatbot (Roky)

## 📋 Descripción

Chatbot asistente para la Veterinaria Drs. Villalobos (Roky). Provee respuestas rápidas sobre servicios, horarios, contacto y ayuda general. Integrado en React con avatar personalizado y preparado para futura conexión a backend/IA.

## 🏗️ Estructura del Módulo

```
global/components/
├── Chatbot.tsx                # Componente principal del chatbot
├── chatbotService.ts          # Fuente de datos y lógica de respuestas
├── images/roky-avatar.png     # Avatar del chatbot (gato)
└── README_CHATBOT.md          # Esta guía
```

## ✅ Características Implementadas

- ✅ Avatar personalizado con fallback
- ✅ UI compacta y accesible
- ✅ Respuestas frecuentes: servicios, horarios, contacto
- ✅ **Consulta de próximas citas disponibles en tiempo real**
- ✅ Integración con calendario de citas
- ✅ Datos reales de la clínica (teléfono, ubicación)
- ✅ Preparado para internacionalización (ES)
- ✅ Listo para integrar IA y backend

## 🔌 Integración

### En `Chatbot.tsx`

```tsx
import Chatbot from "../../global/components/Chatbot";

export default function Vista() {
  return (
    <div className="fixed bottom-4 right-4">
      <Chatbot />
    </div>
  );
}
```

### En `chatbotService.ts`

```ts
export const infoClinica = {
  nombre: "Veterinaria Drs. Villalobos",
  telefono: "+506 8888-8888",
  direccion: "800m Norte del Banco Popular, Naranjo Centro",
  horario: {
    lunesViernes: "08:00 - 18:00",
    sabado: "09:00 - 13:00",
  },
};
```

## 🧩 Props y Tipos

```ts
export type MensajeChat = {
  id: string;
  emisor: "usuario" | "roky";
  texto: string;
  fecha: string; // ISO
};
```

## 🎨 Estilos y Accesibilidad

- Usa Tailwind para estilos
- Botones y inputs con `aria-label`
- Contraste suficiente y foco visible

## 🚀 Futuras Integraciones

- Integración con backend para historial
- Conexión a IA (FAQ dinámicas)
- Soporte multilenguaje y comandos

## 🧪 Prueba Rápida

```tsx
// Render en cualquier vista
<Chatbot />

// Prueba de consulta de citas disponibles
// En el chat, escribe:
// - "¿Cuándo hay citas disponibles?"
// - "¿Cuál es la próxima cita disponible?"
// - "Muéstrame espacios disponibles"
```

## 🆕 Funcionalidad de Consulta de Citas

### Palabras Clave Reconocidas

El chatbot detecta automáticamente las siguientes palabras para mostrar citas disponibles:

- "proxima" / "próxima"
- "disponible" / "disponibilidad"
- "espacio"
- "cuando" + "cita"
- "agenda" / "agendar"

### Lógica de Disponibilidad

```typescript
// 1. Obtiene citas ocupadas desde calendarInfo
// 2. Verifica horarios de atención:
//    - Lunes a Viernes: 8:00 AM - 6:00 PM
//    - Sábados: 9:00 AM - 2:00 PM
// 3. Busca próximos 3 espacios libres
// 4. Formatea respuesta con fecha y hora
```

### Ejemplo de Respuesta

```
📅 Aquí están las próximas citas disponibles:

1. Jueves 5 de diciembre a las 08:00
2. Jueves 5 de diciembre a las 09:00
3. Jueves 5 de diciembre a las 13:00

💡 ¿Te gustaría que te ayude a agendar una de estas citas?
Llama al 2286-6263 o usa nuestro sistema en línea.
```

## 📝 Notas

- No modificar el módulo de inicio al trabajar con el chatbot
- Imágenes deben vivir en `public/images` o ruta accesible

**Servicios Ofrecidos:**

- Consultas veterinarias
- Vacunación y desparasitación
- Cirugías
- Peluquería canina y felina
- Urgencias 24/7
- Hospitalización
- Análisis de laboratorio

**Horario de Atención:**

- Lunes a Viernes: 8:00 AM - 6:00 PM
- Sábados: 9:00 AM - 2:00 PM
- Domingos: Cerrado

**Información de Contacto:**

- Teléfono: 2222-2222
- Ubicación: San José, Costa Rica (Frente al Parque Central)

### 🎭 Animaciones Implementadas

1. **Entrada del Botón Flotante**

   ```typescript
   initial: opacity 0, scale 0
   animate: opacity 1, scale 1
   duration: 0.5s, delay: 0.5s
   ```

2. **Toggle del Botón**

   ```typescript
   whileHover: scale 1.1
   whileTap: scale 0.9
   ```

3. **Apertura/Cierre de Ventana**

   ```typescript
   initial: opacity 0, y 100, scale 0.8
   animate: opacity 1, y 0, scale 1
   transition: spring, duration 0.3s
   ```

4. **Cambio de Ícono**

   ```typescript
   rotate: -180 → 0 (entrada)
   rotate: 0 → 180 (salida)
   ```

5. **Mensajes**

   ```typescript
   initial: opacity 0, y 10
   animate: opacity 1, y 0
   duration: 0.3s
   ```

6. **Indicador de Escritura**
   ```typescript
   animate: y [0, -5, 0]
   duration: 0.6s, repeat infinity
   delays: 0s, 0.2s, 0.4s (secuencial)
   ```

---

## 🏗️ Arquitectura Técnica

### Componente Principal

**Ubicación:** `src/global/components/Chatbot.tsx`

### Dependencias

- `framer-motion` - Animaciones
- `lucide-react` - Iconos (MessageCircle, X, Send, Minimize2)
- `react` - Hooks (useState, useRef, useEffect)

### Estados del Componente

```typescript
interface Mensaje {
  id: string;
  texto: string;
  esUsuario: boolean;
  timestamp: Date;
}

// Estados principales
const [isOpen, setIsOpen] = useState(false); // Ventana abierta/cerrada
const [isMinimized, setIsMinimized] = useState(false); // Ventana minimizada
const [mensajes, setMensajes] = useState<Mensaje[]>(); // Historial de chat
const [inputMensaje, setInputMensaje] = useState(""); // Input actual
const [escribiendo, setEscribiendo] = useState(false); // Bot escribiendo
```

### Flujo de Interacción

```
Usuario escribe mensaje
    ↓
handleEnviarMensaje()
    ↓
Agregar mensaje del usuario
    ↓
setEscribiendo(true)
    ↓
Simular delay (1000ms)
    ↓
obtenerRespuesta(mensaje)
    ↓
Buscar palabra clave
    ↓
Agregar respuesta del bot
    ↓
setEscribiendo(false)
    ↓
scrollToBottom()
```

### Función de Respuestas

```typescript
const obtenerRespuesta = (mensaje: string): string => {
  // 1. Normalizar mensaje (lowercase + trim)
  // 2. Buscar coincidencias en palabras clave
  // 3. Retornar respuesta específica o genérica
};
```

---

## 🚀 Integración Global

### En App.tsx

```tsx
import Chatbot from "./global/components/Chatbot";

function App() {
  return (
    <div>
      <Dashboard />
      <Chatbot /> {/* Accesible desde cualquier vista */}
    </div>
  );
}
```

### Posicionamiento

- `position: fixed`
- `bottom: 24px`
- `right: 24px`
- `z-index: 50` (botón) y `40` (ventana)

---

## 📱 Responsive Design

### Desktop

- Ventana: 384px × 600px
- Posición: Esquina inferior derecha
- Botón: 56px × 56px

### Adaptabilidad

- El chatbot mantiene su posición fija
- Funciona en todas las resoluciones
- Sombras y efectos optimizados

---

## 🎯 Próximas Mejoras (Roadmap)

### Fase 2: Integración Backend

- [ ] Conectar con API real
- [ ] Almacenar conversaciones
- [ ] Autenticación de usuarios
- [ ] Historial persistente

### Fase 3: Inteligencia Artificial

- [ ] Procesamiento de lenguaje natural (NLP)
- [ ] Respuestas contextuales
- [ ] Aprendizaje de interacciones
- [ ] Sugerencias inteligentes

### Fase 4: Funcionalidades Avanzadas

- [ ] Agendar citas desde el chat
- [ ] Enviar archivos (imágenes de mascotas)
- [ ] Notificaciones push
- [ ] Soporte multiidioma
- [ ] Integración con calendario
- [ ] Recordatorios automáticos

### Fase 5: Personalización

- [ ] Tema claro/oscuro
- [ ] Configuración de notificaciones
- [ ] Diferentes avatares para Roky
- [ ] Sonidos personalizables
- [ ] Tamaño de ventana ajustable

---

## 🧪 Casos de Uso de Prueba

### Prueba 1: Información Básica

```
Usuario: "Hola"
Roky: "¡Hola! 👋 Es un placer saludarte..."
```

### Prueba 2: Consulta de Horarios

```
Usuario: "¿Cuál es el horario?"
Roky: "⏰ Nuestro horario de atención es..."
```

### Prueba 3: Servicios

```
Usuario: "¿Qué servicios ofrecen?"
Roky: "🏥 Ofrecemos los siguientes servicios..."
```

### Prueba 4: Emergencias

```
Usuario: "Tengo una emergencia"
Roky: "🚨 Para emergencias urgentes..."
```

### Prueba 5: Pregunta No Reconocida

```
Usuario: "¿Tienen productos para peces?"
Roky: "🤔 Interesante pregunta. Actualmente estoy en modo presentación..."
```

---

## 🎨 Personalización de Estilos

### Colores Principales

```css
Primario: bg-blue-500 to bg-blue-600 (gradiente)
Mensajes Usuario: bg-blue-500
Mensajes Bot: bg-white
Fondo Chat: bg-gray-50
Indicador Online: bg-green-400
Notificación: bg-red-500
```

### Efectos

```css
Sombras: shadow-lg, shadow-xl, shadow-2xl
Bordes redondeados: rounded-full, rounded-2xl
Transiciones: transition-all duration-300
Blur: backdrop-blur-md (si se aplica)
```

---

## 🐛 Solución de Problemas

### El botón no aparece

- Verificar que `Chatbot` esté importado en `App.tsx`
- Revisar z-index (debe ser mayor que otros elementos)
- Confirmar que Framer Motion esté instalado

### Animaciones no funcionan

- Verificar versión de `framer-motion` (^12.23.24)
- Revisar console del navegador para errores
- Asegurar que `AnimatePresence` envuelve elementos condicionales

### Mensajes no se envían

- Verificar que el input no esté vacío
- Revisar función `handleEnviarMensaje`
- Confirmar que el estado `inputMensaje` se actualiza

### Scroll no funciona

- Verificar que `mensajesEndRef` esté correctamente asignado
- Revisar función `scrollToBottom`
- Confirmar que el `useEffect` se ejecuta con dependencia `[mensajes]`

---

## 👨‍💻 Desarrollo

### Comandos

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build
```

### Estructura de Archivos

```
src/
├── global/
│   └── components/
│       └── Chatbot.tsx          # Componente principal
├── App.tsx                       # Integración global
└── layouts/
    └── dashBoardLayout/
        └── Dashboard.tsx
```

---

## 📄 Licencia y Créditos

**Proyecto:** Veterinaria Drs. Villalobos  
**Componente:** Chatbot Roky  
**Versión:** 1.0.0 (Modo Presentación)  
**Tecnologías:** React 19 + TypeScript 5 + Framer Motion 12

---

## 📞 Soporte

Para reportar bugs o sugerir mejoras, contactar al equipo de desarrollo.

**Estado:** ✅ Operacional (Modo Presentación)  
**Última actualización:** Diciembre 2025
