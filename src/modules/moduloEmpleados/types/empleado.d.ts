export type RolEmpleado = "Administrador" | "Empleado";

export type EstadoEmpleado = "Activo" | "Inactivo" | "Baja Temporal";

export interface Empleado {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  rol: RolEmpleado;
  estado: EstadoEmpleado;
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
  documento?: string;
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
  email: string;
  telefono: string;
  rol: RolEmpleado;
}