# Módulo de Gestión de Empleados

## 📋 Descripción

Módulo completo para la gestión integral de empleados de la Veterinaria Drs. Villalobos, implementado siguiendo la arquitectura Screaming Architecture y las historias de usuario EMP-001 a EMP-007. Incluye gestión de turnos, incapacidades, cambio de contraseña y todas las operaciones CRUD con validaciones.

## 🏗️ Estructura del Módulo

```
moduloEmpleados/
├── Empleados.tsx                        # Página principal del módulo (orquestador)
├── components/                          # Componentes específicos
│   ├── FiltroEmpleados.tsx             # Filtros de búsqueda y clasificación
│   ├── TablaEmpleados.tsx              # Tabla con lista de empleados y acciones
│   ├── ModalEmpleado.tsx               # Formulario registro/edición (con validaciones en tiempo real)
│   ├── ModalHorario.tsx                # Gestión de turnos y horarios (EMP-005)
│   ├── ModalIncapacidad.tsx            # Registro de incapacidades (EMP-006)
│   └── ModalCambiarContrasena.tsx      # Cambio de contraseña (EMP-007)
├── hooks/                               # Hooks personalizados
│   ├── index.ts
│   └── useEmpleados.ts                 # Hook para gestión de estado
├── services/                            # Lógica de negocio y API
│   └── empleadoService.ts              # CRUD y operaciones (turnos, incapacidades, contraseña)
├── types/                               # Definiciones TypeScript
│   └── empleado.d.ts                   # Interfaces (Empleado, Turno, Incapacidad, etc.)
├── utils/                               # Utilidades
│   └── helpers.ts                      # Funciones auxiliares
├── routes/                              # Definición de rutas
│   └── empleadosRoutes.ts
└── styles/                              # Estilos específicos
    └── empleados.css                   # Animaciones (fade-in, zoom-in-95)
```

## ✅ Historias de Usuario Implementadas

### HU: EMP-001 - Registrar un nuevo empleado

**Estado**: ✅ Completo

**Características**:

- ✅ Formulario modal con validación en tiempo real (bordes verdes/rojos, íconos)
- ✅ Validación de campos obligatorios: nombre, apellidos, email, teléfono, rol
- ✅ Validación de formato de email con regex
- ✅ Validación de nombre/apellidos (3+ letras, máximo 2 palabras)
- ✅ Formato de teléfono con código de país (+506 por defecto)
- ✅ Validación de teléfono por país (CR=8, MX=10, US=10, ES=9 dígitos)
- ✅ Asignación automática de ID único y fechas
- ✅ Campos especiales para Veterinarios (especialidad, cédula)
- ✅ Overlay con backdrop-blur y confirmación al cerrar sin guardar
- ✅ Animaciones profesionales (fade-in, zoom-in-95)
- ✅ Mensajes de éxito/error con auto-cierre

**Campos removidos**: direccion, observaciones (simplificación de formulario)

### HU: EMP-002 - Modificar información de empleado

**Estado**: ✅ Completo

**Características**:

- ✅ Edición mediante mismo modal de registro (reutilización)
- ✅ Pre-llenado de datos del empleado seleccionado
- ✅ Actualización de datos de contacto con mismas validaciones
- ✅ Cambio de rol y permisos
- ✅ Actualización automática de fechaActualizacion
- ✅ Validación de campos obligatorios
- ✅ Confirmación antes de descartar cambios

### HU: EMP-003 - Desactivar/Reactivar cuenta

**Estado**: ✅ Completo

**Características**:

- ✅ Botones de estado con íconos Power/PowerOff en tabla
- ✅ Cambio de estado Activo ↔ Inactivo
- ✅ Advertencia visual en tabla (badge rojo para Inactivo)
- ✅ Revocación de acceso al sistema al desactivar
- ✅ Reactivación de cuenta con un clic
- ✅ Actualización inmediata en UI

**Nota**: No implementada advertencia de citas pendientes (requiere integración con módulo de citas)

### HU: EMP-004 - Consultar y filtrar empleados

**Estado**: ✅ Completo

**Características**:

- ✅ Listado completo en tabla responsiva con badges
- ✅ Filtro por rol: Todos, Administrador, Veterinario, Recepcionista, Asistente
- ✅ Filtro por estado: Todos, Activo, Inactivo, Baja Temporal
- ✅ Búsqueda en tiempo real por nombre, apellidos o email
- ✅ Combinación de múltiples filtros simultáneos
- ✅ Mensaje "No hay empleados que coincidan con los criterios" cuando no hay resultados
- ✅ Indicador de carga durante operaciones
- ✅ Columnas: Nombre completo, Email, Teléfono, Rol, Estado, Acciones

### HU: EMP-005 - Consultar turnos y horario

**Estado**: ✅ Completo

**Características**:

- ✅ **Modal "Mi Horario"** con 3 vistas en tabs:
  1. **Visualizar Horario**: Calendario mensual con grid de días
     - Navegación mes anterior/siguiente
     - Visualización de turnos asignados por fecha
     - Información de turno: tipo (Mañana/Tarde/Noche/Completo) y horario
     - Días libres marcados claramente
     - Estadísticas: días con turno, días libres, total turnos
  2. **Solicitar Cambio de Turno**:
     - Selector de turno a cambiar
     - Campo de motivo con validación (min 10 caracteres)
     - Envío de solicitud al administrador
     - Notificación automática al admin
     - Estado: Pendiente por defecto
  3. **Días Sin Turno Asignado**:
     - Listado de días libres en el mes actual
     - Tarjetas rojas para cada día sin turno
     - Alerta visual si hay días sin asignar
     - Mensaje de éxito si todos los días están cubiertos
- ✅ Botón púrpura "Mi Horario" (ícono Calendar) en tabla
- ✅ Integración con empleadoService (obtenerTurnosEmpleado, solicitarCambioTurno)
- ✅ Mock data preparado para reemplazar con API real

### HU: EMP-006 - Registrar incapacidad o baja

**Estado**: ✅ Completo

**Características**:

- ✅ **Modal "Registrar Incapacidad o Baja"** completo:
  - Campos: Fecha inicio, Fecha fin, Motivo, Documento médico (opcional), Observaciones
  - Motivos predefinidos: Enfermedad General, Accidente Laboral/No Laboral, Cirugía, Maternidad, Paternidad, Licencia Médica, Otro
  - Validación: fecha fin > fecha inicio, no fechas pasadas
  - Cálculo automático de duración en días
  - Campo para URL/referencia de documento médico
- ✅ **Advertencias visuales**:
  - Banner amarillo explicando consecuencias (cambio a "Baja Temporal", bloqueo de citas/turnos, acceso)
  - Sección informativa sobre el proceso
- ✅ **Cambio automático de estado** a "Baja Temporal"
- ✅ Bloqueo conceptual de nuevas asignaciones (advertencia)
- ✅ Notificación al administrador
- ✅ Botón naranja "Registrar Incapacidad" (ícono AlertCircle) en tabla
- ✅ Integración con empleadoService (registrarIncapacidad)
- ✅ Mensaje de éxito tras registro

### HU: EMP-007 - Actualizar contraseña

**Estado**: ✅ Completo (con simulación)

**Características**:

- ✅ **Modal "Cambiar Contraseña"** completo:
  - 3 campos: Contraseña Actual, Nueva Contraseña, Confirmar Nueva
  - Botones "ojo" para mostrar/ocultar cada contraseña
  - Validación en tiempo real con indicadores visuales
- ✅ **Validaciones de robustez** (requisitos obligatorios):
  - ✅ Mínimo 8 caracteres
  - ✅ Al menos una mayúscula (A-Z)
  - ✅ Al menos un número (0-9)
  - ✓ Minúscula (a-z) - opcional
  - ✓ Carácter especial (!@#$%...) - opcional
- ✅ **Validación de coincidencia**:
  - Bordes verde/rojo en campos
  - Íconos CheckCircle2/XCircle
  - Mensaje de error si no coinciden
- ✅ **Criterios de aceptación**:
  1. **Cambio Exitoso**: Mensaje "¡Contraseña actualizada exitosamente! Debe usar la nueva contraseña en el siguiente inicio de sesión."
  2. **Contraseña Débil**: Muestra requisitos no cumplidos con íconos rojos/verdes
  3. **Contraseña Incorrecta**: Error "Contraseña Actual es Incorrecta"
- ✅ **Simulación de prueba**: Contraseña actual mock = "password123"
- ✅ Botón índigo "Cambiar Contraseña" (ícono Key) en tabla
- ✅ Advertencia de seguridad (contraseña anterior dejará de funcionar)
- ✅ Botón deshabilitado hasta cumplir requisitos
- ✅ Integración con empleadoService (cambiarContrasena)

## 🎨 Características de UI/UX

### Diseño y Estilo

- **Tabla responsiva** con badges de colores para estado y rol
- **Diseño consistente** con paleta de colores del sistema
- **Iconos intuitivos** de Lucide React:
  - 🟣 Calendar (Mi Horario)
  - 🟠 AlertCircle (Registrar Incapacidad)
  - 🔵 Key (Cambiar Contraseña)
  - 🔵 Edit (Editar)
  - ⚫ Power/PowerOff (Activar/Desactivar)
- **Animaciones suaves**:
  - `fade-in`: Aparición gradual de modales
  - `zoom-in-95`: Efecto de zoom en modales
  - Transiciones en botones y hover states

### Validación en Tiempo Real

- **Bordes dinámicos**: Verde (válido), Rojo (inválido), Gris (sin validar)
- **Íconos de validación**: CheckCircle2 (✓), XCircle (✗)
- **Mensajes contextuales**: Debajo de cada campo con error
- **Validaciones implementadas**:
  - Nombre: mínimo 3 letras, máximo 2 palabras
  - Apellidos: mínimo 3 letras, máximo 2 palabras
  - Email: formato válido con @ y dominio
  - Teléfono: código país + validación por país
  - Contraseña: robustez con 5 criterios visuales

### Interacción y Feedback

- **Estados de carga**: Spinner animado durante operaciones async
- **Mensajes de éxito**: Banner verde con auto-cierre
- **Mensajes de error**: Banner rojo con descripción específica
- **Confirmaciones**: Diálogo al cerrar formularios sin guardar
- **Overlays bloqueantes**: backdrop-blur-sm para modales
- **Cierre por clic fuera**: Los modales se cierran al hacer clic sobre el fondo oscurecido (mantiene clics internos)
- **Botones deshabilitados**: Hasta cumplir validaciones requeridas

### Accesibilidad

- **aria-label** en botones de cerrar
- **title** en botones de acciones de tabla
- **Placeholders descriptivos** en inputs
- **Labels con asterisco** para campos obligatorios
- **Contraste adecuado** en textos y botones

### Responsive Design

- **Grid adaptativo**: 1 columna (móvil) → 2 columnas (tablet+)
- **Tabla con scroll horizontal** en móviles
- **Modales con max-height**: 90vh con overflow-y-auto
- **Padding y spacing** consistentes

## 🔧 Tecnologías Utilizadas

- **React 19.1.1** con TypeScript en modo strict
- **React Router DOM** para navegación SPA
- **Lucide React** para iconografía (Calendar, Lock, Key, AlertCircle, Edit, Power, etc.)
- **Tailwind CSS 3** para estilos utility-first
- **CSS Animations** personalizadas (keyframes para fade-in, zoom-in-95)
- **TypeScript 5+** con interfaces estrictas
- **Vite 7.1.12** como bundler y dev server

## 🚀 Cómo Usar

### Acceder al Módulo

1. Navegar a `/empleados` desde el Sidebar
2. El módulo carga automáticamente la lista de empleados
3. Visualiza empleados en tabla con badges de estado y rol

### Registrar un Empleado Nuevo

1. Clic en botón **"Nuevo Empleado"** (parte superior derecha)
2. Completar formulario (campos con **\*** son obligatorios):
   - **Nombre**: 3+ letras, máx 2 palabras (validación en tiempo real)
   - **Apellidos**: 3+ letras, máx 2 palabras
   - **Email**: formato válido con @ y dominio
   - **Teléfono**: formato +506 por defecto (cambia según país)
   - **Rol**: Administrador, Veterinario, Recepcionista o Asistente
3. Si es **Veterinario**, completar:
   - Especialidad (ej: Cirugía, Medicina Interna)
   - Cédula profesional (ej: VET-12345)
4. Observa validación visual: bordes verdes (✓) o rojos (✗)
5. Clic en **"Guardar Empleado"**
6. Mensaje de éxito y cierre automático del modal

### Filtrar y Buscar Empleados

- **Búsqueda por texto**: Escribe nombre, apellidos o email en barra de búsqueda
- **Filtro por rol**: Dropdown con opciones (Todos, Administrador, Veterinario, etc.)
- **Filtro por estado**: Dropdown (Todos, Activo, Inactivo, Baja Temporal)
- **Combinación múltiple**: Los filtros se aplican simultáneamente
- **Sin resultados**: Mensaje "No hay empleados que coincidan con los criterios"

### Editar Empleado

1. Clic en botón **azul de editar** (ícono lápiz) en la fila del empleado
2. Modal se abre con datos pre-cargados
3. Modificar campos necesarios (mismas validaciones que registro)
4. Clic en **"Actualizar Empleado"**
5. Cambios se reflejan inmediatamente en tabla

### Cambiar Estado (Activar/Desactivar)

- **Desactivar empleado activo**:
  1. Clic en botón **negro** (ícono PowerOff)
  2. Estado cambia a "Inactivo" (badge rojo)
  3. Acceso al sistema revocado
- **Reactivar empleado inactivo**:
  1. Clic en botón **verde** (ícono Power)
  2. Estado cambia a "Activo" (badge verde)
  3. Acceso al sistema restaurado

### Consultar Horario y Turnos (EMP-005)

1. Clic en botón **púrpura "Mi Horario"** (ícono Calendar)
2. Modal con 3 tabs:
   - **Visualizar Horario**:
     - Calendario mensual con turnos asignados
     - Navegación ← → entre meses
     - Info de cada turno: tipo y horario
     - Estadísticas: días con turno, días libres, total
   - **Solicitar Cambio de Turno**:
     - Seleccionar turno a cambiar
     - Escribir motivo (mín 10 caracteres)
     - Enviar solicitud al administrador
   - **Días Sin Turno**:
     - Lista de días libres en mes actual
     - Alertas si hay días sin asignar

### Registrar Incapacidad (EMP-006)

1. Clic en botón **naranja "Registrar Incapacidad"** (ícono AlertCircle)
2. Completar formulario:
   - **Fecha de Inicio**: No puede ser en el pasado
   - **Fecha de Fin**: Debe ser posterior a inicio
   - **Motivo**: Seleccionar de lista predefinida
   - **Documento Médico** (opcional): URL o referencia
   - **Observaciones** (opcional): Información adicional
3. Ver **duración calculada** automáticamente en días
4. Leer advertencias sobre consecuencias (cambio a "Baja Temporal")
5. Clic en **"Registrar Incapacidad"**
6. Estado del empleado cambia automáticamente
7. Administrador recibe notificación

### Cambiar Contraseña (EMP-007)

1. Clic en botón **índigo "Cambiar Contraseña"** (ícono Key)
2. Completar 3 campos:
   - **Contraseña Actual**: Para simulación usar `password123`
   - **Nueva Contraseña**: Cumplir requisitos (8+ chars, mayúscula, número)
   - **Confirmar Nueva**: Debe coincidir exactamente
3. Ver **validación en tiempo real**:
   - Requisitos con íconos ✓ verdes / ✗ rojos
   - Bordes verdes cuando válido
4. Botón "ojo" para mostrar/ocultar contraseñas
5. Botón **"Cambiar Contraseña"** se habilita al cumplir requisitos
6. Mensaje de éxito: "¡Contraseña actualizada exitosamente!"
7. Modal se cierra automáticamente tras 2 segundos

## 📝 Datos de Prueba

El módulo incluye 2 empleados mock para testing:

### 1. María González Pérez

- **Email**: maria.gonzalez@veterinaria.com
- **Teléfono**: 555-0101
- **Rol**: Veterinario (badge azul)
- **Especialidad**: Cirugía
- **Cédula**: VET-12345
- **Estado**: Activo (badge verde)
- **Fecha Contratación**: 15 de enero, 2023

### 2. Carlos Ramírez López

- **Email**: carlos.ramirez@veterinaria.com
- **Teléfono**: 555-0102
- **Rol**: Recepcionista (badge gris)
- **Estado**: Activo (badge verde)
- **Fecha Contratación**: 20 de marzo, 2023

### Datos para Pruebas de Validación

**Contraseña actual (simulación EMP-007)**:

```
password123
```

**Teléfonos por país** (formato automático):

- Costa Rica (+506): 8 dígitos → `+506 61531132`
- México (+52): 10 dígitos → `+52 5512345678`
- EE.UU. (+1): 10 dígitos → `+1 5551234567`
- España (+34): 9 dígitos → `+34 612345678`

**Ejemplos de contraseñas robustas**:

- ✅ `MiPassword123` (cumple todos los requisitos)
- ✅ `Veterinaria2025!` (con carácter especial)
- ✅ `DrsVillalobos1` (sin especial, pero válido)
- ❌ `password` (no cumple: sin mayúscula, sin número, < 8 chars)
- ❌ `PASSWORD123` (no cumple: sin minúscula, pero válido con solo mayúscula y número)

## 🔮 Funcionalidades Futuras / Mejoras Potenciales

### Integración con Otros Módulos

- [ ] Sincronización con módulo de **Citas** (advertencia de citas pendientes al desactivar)
- [ ] Integración con módulo de **Finanzas** (por definir)
- [ ] Vinculación con **Sistema de Inventario** (por definir)
- [ ] Conexión con **Dashboard** (por definir)

### Turnos y Horarios Avanzados

- [ ] Generación automática de turnos por semana/mes
- [ ] Calendario drag-and-drop para reasignar turnos
- [ ] Sistema de intercambio de turnos entre empleados
- [ ] Notificaciones push para recordatorios de turno
- [ ] Exportación de horarios a PDF/Excel
- [ ] Vista de cuadrante mensual general (todos los empleados)

### Gestión de Incapacidades

- [ ] Panel de administrador para aprobar/rechazar solicitudes
- [ ] Historial completo de incapacidades por empleado
- [ ] Reactivación automática al finalizar fecha de incapacidad
- [ ] Subida de archivos (escáner de documentos médicos)
- [ ] Reportes de ausentismo y estadísticas

### Perfil de Empleado

- [ ] Página de perfil individual con foto
- [ ] Historial de cambios de rol y estado
- [ ] Documentos adjuntos (contratos, certificados, títulos)
- [ ] Evaluaciones de desempeño
- [ ] Capacitaciones y cursos realizados

### Seguridad y Permisos

- [ ] Sistema de roles y permisos granular (RBAC)
- [ ] Autenticación de dos factores (2FA)
- [ ] Recuperación de contraseña por email
- [ ] Historial de cambios de contraseña
- [ ] Sesiones activas y cierre remoto
- [ ] Logs de auditoría (quién modificó qué y cuándo)

### Reportes y Analytics

- [ ] Dashboard de empleados con KPIs
- [ ] Reporte de asistencia y puntualidad
- [ ] Análisis de rotación de personal
- [ ] Gráficos de distribución por rol, estado, especialidad
- [ ] Exportación de reportes a PDF/Excel

### UX y Accesibilidad

- [ ] Modo oscuro (dark mode)
- [ ] Personalización de columnas en tabla
- [ ] Exportación de lista de empleados (CSV, PDF)
- [ ] Paginación para listas grandes (>50 empleados)
- [ ] Ordenamiento por columnas (nombre, fecha, etc.)
- [ ] Búsqueda avanzada con múltiples criterios
- [ ] Soporte multiidioma (i18n)

## 🧪 Testing

### Validación del Módulo Completo

```bash
# 1. Instalar dependencias (si es necesario)
npm install

# 2. Build del proyecto para verificar TypeScript
npm run build

# 3. Iniciar modo desarrollo
npm run dev

# 4. Abrir en navegador
# http://localhost:5173/empleados
```

### Checklist de Pruebas Manuales

#### ✅ EMP-001: Registrar Empleado

- [ ] Abrir modal "Nuevo Empleado"
- [ ] Validar campos obligatorios (intenta guardar sin llenar)
- [ ] Validar formato de email (prueba: `test@`, `test.com`, `@test.com`)
- [ ] Validar nombre/apellidos (prueba: `ab`, `Tres Palabras Aqui`)
- [ ] Validar teléfono por país (CR: 8 dígitos, MX: 10, etc.)
- [ ] Guardar empleado con datos válidos
- [ ] Verificar mensaje de éxito
- [ ] Confirmar que aparece en tabla

#### ✅ EMP-002: Modificar Empleado

- [ ] Clic en botón editar (lápiz azul)
- [ ] Verificar datos pre-cargados
- [ ] Modificar email y teléfono
- [ ] Cambiar rol (ej: Recepcionista → Veterinario)
- [ ] Guardar cambios
- [ ] Verificar actualización en tabla

#### ✅ EMP-003: Cambiar Estado

- [ ] Desactivar empleado activo (botón PowerOff negro)
- [ ] Verificar badge cambia a rojo "Inactivo"
- [ ] Reactivar empleado (botón Power verde)
- [ ] Verificar badge cambia a verde "Activo"

#### ✅ EMP-004: Filtrar y Buscar

- [ ] Buscar por nombre (ej: "María")
- [ ] Filtrar por rol "Veterinario"
- [ ] Filtrar por estado "Activo"
- [ ] Combinar filtros múltiples
- [ ] Verificar mensaje "No hay empleados..." con criterio sin resultados
- [ ] Limpiar filtros

#### ✅ EMP-005: Turnos y Horario

- [ ] Clic en "Mi Horario" (botón púrpura Calendar)
- [ ] **Tab Visualizar Horario**:
  - [ ] Ver calendario del mes actual
  - [ ] Navegar a mes anterior/siguiente
  - [ ] Verificar turnos mock mostrados
  - [ ] Ver estadísticas (días con turno, libres)
- [ ] **Tab Solicitar Cambio**:
  - [ ] Seleccionar turno
  - [ ] Escribir motivo (mín 10 chars)
  - [ ] Enviar solicitud
  - [ ] Verificar mensaje de éxito
- [ ] **Tab Días Sin Turno**:
  - [ ] Ver lista de días libres
  - [ ] Verificar alertas visuales

#### ✅ EMP-006: Registrar Incapacidad

- [ ] Clic en "Registrar Incapacidad" (botón naranja AlertCircle)
- [ ] Intentar fecha inicio en pasado (debe fallar)
- [ ] Intentar fecha fin < fecha inicio (debe fallar)
- [ ] Seleccionar fechas válidas
- [ ] Ver cálculo automático de duración
- [ ] Seleccionar motivo de lista
- [ ] Agregar documento médico (URL)
- [ ] Registrar incapacidad
- [ ] Verificar estado cambia a "Baja Temporal"

#### ✅ EMP-007: Cambiar Contraseña

- [ ] Clic en "Cambiar Contraseña" (botón índigo Key)
- [ ] Intentar contraseña actual incorrecta (ej: `wrong123`)
- [ ] Ver error "Contraseña Actual es Incorrecta"
- [ ] Usar contraseña correcta: `password123`
- [ ] Probar contraseña débil: `abc` (ver requisitos rojos)
- [ ] Probar contraseña sin mayúscula: `password123` (falla)
- [ ] Probar contraseña sin número: `Password` (falla)
- [ ] Usar contraseña robusta: `MiPassword123`
- [ ] Ver requisitos en verde ✓
- [ ] Confirmar contraseña (debe coincidir)
- [ ] Cambiar contraseña
- [ ] Verificar mensaje de éxito
- [ ] Verificar modal se cierra automáticamente

### Pruebas de Regresión

- [ ] Cerrar modal sin guardar (verificar confirmación)
- [ ] Validación visual en tiempo real (bordes verdes/rojos)
- [ ] Estados de carga (spinners durante operaciones)
- [ ] Responsive design (probar en móvil/tablet)
- [ ] Animaciones suaves (fade-in, zoom-in-95)

## 📚 Notas Técnicas

### Servicios Mock vs API Real

**Estado Actual**: Todos los servicios usan datos mock en memoria

**Para integrar con API real**:

```typescript
// Antes (Mock):
export const obtenerEmpleados = async (...) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return empleadosMock.filter(...);
};

// Después (API Real):
export const obtenerEmpleados = async (filtros) => {
  const params = new URLSearchParams(filtros);
  const response = await fetch(`/api/empleados?${params}`);
  if (!response.ok) throw new Error('Error al obtener empleados');
  return await response.json();
};
```

**Funciones a reemplazar** en `empleadoService.ts`:

- `obtenerEmpleados()` → GET `/api/empleados`
- `registrarEmpleado()` → POST `/api/empleados`
- `modificarEmpleado()` → PUT `/api/empleados/:id`
- `cambiarEstadoEmpleado()` → PATCH `/api/empleados/:id/estado`
- `obtenerTurnosEmpleado()` → GET `/api/empleados/:id/turnos`
- `solicitarCambioTurno()` → POST `/api/turnos/solicitudes`
- `registrarIncapacidad()` → POST `/api/incapacidades`
- `cambiarContrasena()` → PUT `/api/empleados/:id/contrasena`

### Gestión de Estado

**Estado Local con useState**:

```typescript
// Empleados.tsx
const [empleados, setEmpleados] = useState<Empleado[]>([]);
const [modalAbierto, setModalAbierto] = useState(false);
// ... etc
```

**Consideraciones para escalabilidad**:

- Para apps grandes, considerar **Context API** o **Zustand**
- Para sincronización con backend, considerar **React Query** o **SWR**
- Para formularios complejos, considerar **React Hook Form**

### Validaciones

**Validación en Cliente** (ModalEmpleado.tsx):

```typescript
const validateNombre = (nombre: string): boolean => {
  const trimmed = nombre.trim();
  const palabras = trimmed.split(/\s+/).filter((p) => p.length > 0);
  return trimmed.length >= 3 && palabras.length <= 2;
};
```

**Validación en Servicio** (empleadoService.ts):

```typescript
if (!emailRegex.test(datos.email)) {
  throw new Error("El formato del email es inválido");
}
```

**Recomendación**: Mantener validaciones en ambos lados (cliente para UX, servidor para seguridad)

### TypeScript e Interfaces

**Tipado estricto** en `empleado.d.ts`:

```typescript
export interface Empleado {
  id: string;
  nombre: string;
  apellidos: string;
  // ... campos obligatorios
  especialidad?: string; // opcional con ?
}

export type RolEmpleado =
  | "Administrador"
  | "Veterinario"
  | "Recepcionista"
  | "Asistente"; // Union type
```

**Beneficios**:

- Autocompletado en IDE
- Detección de errores en compile-time
- Refactoring seguro
- Documentación implícita

### Permisos y Roles

**Estructura preparada** para sistema RBAC:

```typescript
// Ejemplo de implementación futura:
const PERMISOS = {
  Administrador: ["crear", "editar", "eliminar", "ver"],
  Veterinario: ["ver", "editarPropio"],
  Recepcionista: ["ver", "crear"],
  Asistente: ["ver"],
};

const tienePermiso = (rol: RolEmpleado, accion: string) => {
  return PERMISOS[rol]?.includes(accion) ?? false;
};
```

**Integración con componentes**:

```typescript
{
  tienePermiso(usuarioActual.rol, "eliminar") && (
    <button onClick={handleEliminar}>Eliminar</button>
  );
}
```

### Optimizaciones de Rendimiento

**Implementadas**:

- ✅ Validaciones debounced con timeouts internos
- ✅ Estados de carga para feedback inmediato
- ✅ Filtrado en cliente (rápido para datasets pequeños)

**Recomendadas para producción**:

- [ ] Paginación del lado del servidor (>100 empleados)
- [ ] Virtualización de tabla (react-window) para >1000 filas
- [ ] Debounce en búsqueda (lodash.debounce o custom hook)
- [ ] Lazy loading de modales (React.lazy + Suspense)
- [ ] Memoización de componentes costosos (React.memo)

### Seguridad

**Medidas implementadas**:

- ✅ Validación de robustez de contraseña
- ✅ Confirmación antes de acciones críticas
- ✅ Mensajes de error sin exponer info sensible

**Recomendaciones para producción**:

- [ ] Encriptación de contraseñas con bcrypt/argon2 (backend)
- [ ] Tokens JWT con expiración para sesiones
- [ ] Rate limiting en endpoints sensibles
- [ ] Sanitización de inputs (prevenir XSS/SQL injection)
- [ ] HTTPS obligatorio en producción
- [ ] Headers de seguridad (CSP, HSTS, etc.)

### Accesibilidad (a11y)

**Implementado**:

- ✅ `aria-label` en botones sin texto
- ✅ `title` tooltips en iconos
- ✅ Labels asociados a inputs
- ✅ Contraste WCAG AA

**Mejoras futuras**:

- [ ] Navegación completa por teclado (Tab, Enter, Esc)
- [ ] Anuncios de mensajes con `aria-live`
- [ ] Skip links para navegación rápida
- [ ] Modo de alto contraste
- [ ] Soporte para lectores de pantalla (NVDA, JAWS)

## 🤝 Contribuciones y Arquitectura

### Principios de Screaming Architecture

El módulo sigue los principios de **Screaming Architecture** (Arquitectura Gritona):

> "La arquitectura debe gritar el propósito del sistema, no los frameworks que usa"

**Organización por features**, no por capas técnicas:

```
moduloEmpleados/              ← "¡Esto es sobre EMPLEADOS!"
├── components/               ← UI específica de empleados
├── services/                 ← Lógica de negocio de empleados
├── types/                    ← Dominio de empleados
└── hooks/                    ← Estado de empleados
```

**vs** organización tradicional MVC:

```
src/
├── models/                   ← Todos los modelos mezclados
├── views/                    ← Todas las vistas mezcladas
└── controllers/              ← Todos los controladores mezclados
```

### Guías de Contribución

#### 1. Estructura de Archivos

**✅ Hacer**:

- Crear archivos en la carpeta correcta según responsabilidad
- Un componente = un archivo (ej: `ModalEmpleado.tsx`)
- Nombres descriptivos y específicos

**❌ Evitar**:

- Archivos "cajón de sastre" (ej: `utils/helpers.ts` con 1000 líneas)
- Componentes genéricos en carpetas específicas
- Mezclar lógica de negocio con UI

#### 2. Componentes (`components/`)

**Responsabilidad**: Solo UI sin lógica de negocio

```typescript
// ✅ BIEN: Componente puro de UI
const ModalEmpleado = ({ isOpen, onClose, onSubmit, empleado }) => {
  const [formData, setFormData] = useState(empleado);

  return (
    <Modal isOpen={isOpen}>
      <form onSubmit={() => onSubmit(formData)}>
        {/* JSX */}
      </form>
    </Modal>
  );
};

// ❌ MAL: Lógica de API en componente
const ModalEmpleado = () => {
  const handleSubmit = async () => {
    await fetch('/api/empleados', { method: 'POST', ... });
    // ← Esto va en services/
  };
};
```

#### 3. Servicios (`services/`)

**Responsabilidad**: Lógica de negocio y comunicación con API

```typescript
// ✅ BIEN: Función pura con validaciones
export const registrarEmpleado = async (datos: FormularioEmpleado) => {
  // Validaciones
  if (!emailRegex.test(datos.email)) {
    throw new Error("Email inválido");
  }

  // Comunicación con API
  const response = await fetch('/api/empleados', { ... });
  return await response.json();
};

// ❌ MAL: Manipulación de DOM o estado de React
export const registrarEmpleado = async (datos) => {
  document.getElementById('spinner').style.display = 'block';
  // ← Esto va en componentes
};
```

#### 4. Tipos (`types/`)

**Responsabilidad**: Definiciones de TypeScript del dominio

```typescript
// ✅ BIEN: Interfaces del dominio de empleados
export interface Empleado {
  id: string;
  nombre: string;
  // ...
}

export type RolEmpleado = "Administrador" | "Veterinario";

// ❌ MAL: Tipos genéricos de UI (van en global/)
export interface ButtonProps {
  color: string;
  onClick: () => void;
}
```

#### 5. Hooks (`hooks/`)

**Responsabilidad**: Lógica reutilizable de estado

```typescript
// ✅ BIEN: Hook personalizado
export const useEmpleados = () => {
  const [empleados, setEmpleados] = useState<Empleado[]>([]);
  const [loading, setLoading] = useState(false);

  const cargar = async () => {
    setLoading(true);
    const data = await obtenerEmpleados();
    setEmpleados(data);
    setLoading(false);
  };

  return { empleados, loading, cargar };
};

// ❌ MAL: Hook con lógica de UI específica
export const useEmpleados = () => {
  const [modalOpen, setModalOpen] = useState(false);
  // ← Esto va en el componente específico
};
```

### Checklist de Pull Request

Antes de hacer commit, verificar:

- [ ] **TypeScript**: Sin errores de compilación (`npm run build`)
- [ ] **Estructura**: Archivos en carpetas correctas
- [ ] **Naming**: Nombres descriptivos y consistentes
- [ ] **Validaciones**: En cliente Y en servicio
- [ ] **Tipos**: Interfaces definidas en `types/`
- [ ] **Comentarios**: Código auto-explicativo, comentarios solo cuando necesario
- [ ] **Imports**: Ordenados (React → librerías → tipos → componentes locales)
- [ ] **Props**: Interfaces definidas para componentes
- [ ] **Error Handling**: Try-catch en async, mensajes específicos
- [ ] **Responsividad**: Probado en móvil/tablet/desktop
- [ ] **Accesibilidad**: aria-labels, títulos, labels asociados

### Convenciones de Código

**Nombres de archivos**:

- Componentes: `PascalCase.tsx` (ej: `ModalEmpleado.tsx`)
- Servicios: `camelCase.ts` (ej: `empleadoService.ts`)
- Tipos: `camelCase.d.ts` (ej: `empleado.d.ts`)
- Hooks: `camelCase.ts` (ej: `useEmpleados.ts`)

**Formato de código**:

- Indentación: 2 espacios
- Comillas: Dobles `"` para JSX, simples `'` para TS
- Punto y coma: Siempre al final de statements
- Prettier/ESLint: Seguir configuración del proyecto

### Contacto y Soporte

Para dudas sobre el módulo:

- Revisar este README primero
- Explorar código existente como referencia
- Mantener consistencia con patrones establecidos

---

## 📊 Resumen del Módulo

| Aspecto                   | Detalle                                                                                                               |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| **Historias de Usuario**  | 7 completadas (EMP-001 a EMP-007)                                                                                     |
| **Componentes React**     | 6 (Empleados, TablaEmpleados, FiltroEmpleados, ModalEmpleado, ModalHorario, ModalIncapacidad, ModalCambiarContrasena) |
| **Líneas de Código**      | ~2,500+ (TypeScript + JSX)                                                                                            |
| **Interfaces TypeScript** | 8 (Empleado, Turno, Incapacidad, SolicitudCambioTurno, etc.)                                                          |
| **Funciones de Servicio** | 8 (CRUD + turnos + incapacidades + contraseña)                                                                        |
| **Validaciones**          | 15+ (email, teléfono, nombre, contraseña, fechas, etc.)                                                               |
| **Modales**               | 4 (Registro/Edición, Horario, Incapacidad, Contraseña)                                                                |
| **Filtros**               | 3 (Búsqueda, Rol, Estado)                                                                                             |
| **Estados**               | 3 tipos (Activo, Inactivo, Baja Temporal)                                                                             |
| **Roles**                 | 4 tipos (Administrador, Veterinario, Recepcionista, Asistente)                                                        |
| **Animaciones CSS**       | 2 (fade-in, zoom-in-95)                                                                                               |

---

**Desarrollado para**: Veterinaria Drs. Villalobos  
**Proyecto**: Sistema de Gestión Veterinaria  
**Rama**: Jeffdev  
**Fecha de Última Actualización**: Diciembre 2025  
**Versión**: 2.0.0 (Completo con todas las HU)  
**Tecnología**: React 19.1.1 + TypeScript 5 + Tailwind CSS 3 + Vite 7.1.12

---

## 📄 Licencia

Este módulo es parte del sistema propietario de Veterinaria Drs. Villalobos. Todos los derechos reservados.
