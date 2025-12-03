// Tipos e interfaces para el módulo de Empleados

export type RolEmpleado =
  | "Administrador"
  | "Veterinario"
  | "Recepcionista"
  | "Asistente";

export type EstadoEmpleado = "Activo" | "Inactivo" | "Baja Temporal";

export interface Empleado {
  id: string;
  nombre: string;
  apellidos: string;
  email: string;
  telefono: string;
  direccion?: string;
  rol: RolEmpleado;
  estado: EstadoEmpleado;
  fechaContratacion: string;
  especialidad?: string; // Para veterinarios
  cedula?: string; // Para veterinarios
  salario?: number;
  observaciones?: string;
  fechaCreacion: string;
  fechaActualizacion: string;
}

export interface Turno {
  id: string;
  empleadoId: string;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  descripcion?: string;
  tipo: "Mañana" | "Tarde" | "Noche" | "Completo";
}

export interface CitaEmpleado {
  id: string;
  empleadoId: string;
  titulo: string;
  inicio: Date;
  fin: Date;
  cliente?: string;
  mascota?: string;
  tipo: "Cita" | "Turno";
}

export interface Incapacidad {
  id: string;
  empleadoId: string;
  fechaInicio: string;
  fechaFin: string;
  motivo: string;
  documento?: string; // URL del documento médico
  observaciones?: string;
  estado: "Pendiente" | "Aprobada" | "Rechazada";
}

export interface SolicitudCambioTurno {
  id: string;
  empleadoId: string;
  turnoOriginalId: string;
  turnoNuevoId: string;
  motivo: string;
  estado: "Pendiente" | "Aprobada" | "Rechazada";
  fechaSolicitud: string;
}

export interface CambioContrasena {
  contrasenaActual: string;
  contrasenaNueva: string;
  confirmacionContrasena: string;
}

export interface FiltrosEmpleado {
  busqueda?: string;
  rol?: RolEmpleado | "Todos";
  estado?: EstadoEmpleado | "Todos";
}

export interface FormularioEmpleado {
  nombre: string;
  apellidos: string;
  email: string;
  telefono: string;
  rol: RolEmpleado;
  especialidad?: string;
  cedula?: string;
}
