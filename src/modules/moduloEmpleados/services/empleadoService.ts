// Servicios para gestión de empleados
import type {
  Empleado,
  FormularioEmpleado,
  Turno,
  Incapacidad,
  SolicitudCambioTurno,
  CambioContrasena,
} from "../types/empleado";

// Mock data - Reemplazar con llamadas reales a la API
const empleadosMock: Empleado[] = [
  {
    id: "1",
    nombre: "María",
    apellidos: "González Pérez",
    email: "maria.gonzalez@veterinaria.com",
    telefono: "555-0101",
    direccion: "Calle Principal 123",
    rol: "Veterinario",
    estado: "Activo",
    fechaContratacion: "2023-01-15",
    especialidad: "Cirugía",
    cedula: "VET-12345",
    fechaCreacion: "2023-01-15",
    fechaActualizacion: "2023-01-15",
  },
  {
    id: "2",
    nombre: "Carlos",
    apellidos: "Ramírez López",
    email: "carlos.ramirez@veterinaria.com",
    telefono: "555-0102",
    rol: "Recepcionista",
    estado: "Activo",
    fechaContratacion: "2023-03-20",
    fechaCreacion: "2023-03-20",
    fechaActualizacion: "2023-03-20",
  },
];

// EMP-001 y EMP-004: Obtener lista de empleados con filtros
export const obtenerEmpleados = async (filtros?: {
  busqueda?: string;
  rol?: string;
  estado?: string;
}): Promise<Empleado[]> => {
  // Simular delay de red
  await new Promise((resolve) => setTimeout(resolve, 500));

  let resultado = [...empleadosMock];

  if (filtros?.busqueda) {
    const busqueda = filtros.busqueda.toLowerCase();
    resultado = resultado.filter(
      (emp) =>
        emp.nombre.toLowerCase().includes(busqueda) ||
        emp.apellidos.toLowerCase().includes(busqueda) ||
        emp.email.toLowerCase().includes(busqueda)
    );
  }

  if (filtros?.rol && filtros.rol !== "Todos") {
    resultado = resultado.filter((emp) => emp.rol === filtros.rol);
  }

  if (filtros?.estado && filtros.estado !== "Todos") {
    resultado = resultado.filter((emp) => emp.estado === filtros.estado);
  }

  return resultado;
};

// EMP-001: Registrar nuevo empleado
export const registrarEmpleado = async (
  datos: FormularioEmpleado
): Promise<Empleado> => {
  await new Promise((resolve) => setTimeout(resolve, 800));

  // Validaciones
  if (!datos.nombre || !datos.apellidos || !datos.email || !datos.telefono) {
    throw new Error("Todos los campos obligatorios deben estar completos");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(datos.email)) {
    throw new Error("El formato del email es inválido");
  }

  const nuevoEmpleado: Empleado = {
    id: Date.now().toString(),
    ...datos,
    estado: "Activo",
    fechaContratacion: new Date().toISOString().split("T")[0],
    fechaCreacion: new Date().toISOString(),
    fechaActualizacion: new Date().toISOString(),
  };

  empleadosMock.push(nuevoEmpleado);
  return nuevoEmpleado;
};

// EMP-002: Modificar empleado
export const modificarEmpleado = async (
  id: string,
  datos: Partial<FormularioEmpleado>
): Promise<Empleado> => {
  await new Promise((resolve) => setTimeout(resolve, 800));

  const index = empleadosMock.findIndex((emp) => emp.id === id);
  if (index === -1) {
    throw new Error("Empleado no encontrado");
  }

  const empleadoActualizado = {
    ...empleadosMock[index],
    ...datos,
    fechaActualizacion: new Date().toISOString(),
  };

  empleadosMock[index] = empleadoActualizado;
  return empleadoActualizado;
};

// EMP-003: Desactivar/Reactivar cuenta
export const cambiarEstadoEmpleado = async (
  id: string,
  nuevoEstado: "Activo" | "Inactivo"
): Promise<Empleado> => {
  await new Promise((resolve) => setTimeout(resolve, 600));

  const index = empleadosMock.findIndex((emp) => emp.id === id);
  if (index === -1) {
    throw new Error("Empleado no encontrado");
  }

  empleadosMock[index].estado = nuevoEstado;
  empleadosMock[index].fechaActualizacion = new Date().toISOString();

  return empleadosMock[index];
};

// EMP-005: Obtener turnos del empleado
export const obtenerTurnosEmpleado = async (
  empleadoId: string,
  _mes?: string
): Promise<Turno[]> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Mock data de turnos
  return [
    {
      id: "1",
      empleadoId,
      fecha: "2025-11-25",
      horaInicio: "08:00",
      horaFin: "16:00",
      tipo: "Mañana",
      descripcion: "Turno regular",
    },
    {
      id: "2",
      empleadoId,
      fecha: "2025-11-26",
      horaInicio: "08:00",
      horaFin: "16:00",
      tipo: "Mañana",
    },
  ];
};

// EMP-005: Solicitar cambio de turno
export const solicitarCambioTurno = async (
  solicitud: Omit<SolicitudCambioTurno, "id" | "fechaSolicitud" | "estado">
): Promise<SolicitudCambioTurno> => {
  await new Promise((resolve) => setTimeout(resolve, 600));

  return {
    ...solicitud,
    id: Date.now().toString(),
    estado: "Pendiente",
    fechaSolicitud: new Date().toISOString(),
  };
};

// EMP-006: Registrar incapacidad
export const registrarIncapacidad = async (
  datos: Omit<Incapacidad, "id" | "estado">
): Promise<Incapacidad> => {
  await new Promise((resolve) => setTimeout(resolve, 700));

  // Validar fechas
  const inicio = new Date(datos.fechaInicio);
  const fin = new Date(datos.fechaFin);

  if (fin < inicio) {
    throw new Error(
      "La fecha de fin no puede ser anterior a la fecha de inicio"
    );
  }

  const nuevaIncapacidad: Incapacidad = {
    ...datos,
    id: Date.now().toString(),
    estado: "Aprobada",
  };

  // Actualizar estado del empleado
  const empleado = empleadosMock.find((emp) => emp.id === datos.empleadoId);
  if (empleado) {
    empleado.estado = "Baja Temporal";
  }

  return nuevaIncapacidad;
};

// EMP-007: Cambiar contraseña
export const cambiarContrasena = async (
  _empleadoId: string,
  datos: CambioContrasena
): Promise<void> => {
  await new Promise((resolve) => setTimeout(resolve, 800));

  // Validar contraseña actual (mock)
  if (datos.contrasenaActual !== "password123") {
    throw new Error("Contraseña Actual es Incorrecta");
  }

  // Validar contraseñas coincidan
  if (datos.contrasenaNueva !== datos.confirmacionContrasena) {
    throw new Error("Las contraseñas no coinciden");
  }

  // Validar robustez
  if (datos.contrasenaNueva.length < 8) {
    throw new Error("La contraseña debe tener al menos 8 caracteres");
  }

  if (!/[A-Z]/.test(datos.contrasenaNueva)) {
    throw new Error("La contraseña debe contener al menos una mayúscula");
  }

  if (!/[0-9]/.test(datos.contrasenaNueva)) {
    throw new Error("La contraseña debe contener al menos un número");
  }

  // Simular actualización exitosa
  return;
};

// Obtener empleado por ID
export const obtenerEmpleadoPorId = async (
  id: string
): Promise<Empleado | null> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return empleadosMock.find((emp) => emp.id === id) || null;
};
