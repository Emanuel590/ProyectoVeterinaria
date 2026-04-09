export type Empleado = {
    diasLibres: number,
    diasConTurno: number
}

export interface EmpleadosRequest extends Empleado {
    userID: string,
    estadoID: number
}

export interface EmpleadosResponse extends Empleado {
    empleadoID: string,
    userID: string,
    nombre: string,
    correo: string,
    telefono: string,
    estado: string,
    roleID: number,
}

export interface EmpleadoID{
    empleadoID: string
}

export interface UserIDResponse {
    userID: string
}

// Tipos para el módulo de Incapacidades
export interface IncapacidadRequest {
    empleadoID: string;
    fechaInicio: string;
    fechaFin: string;
    motivo: string;
    observaciones?: string;
    estadoID: number;
}

export interface IncapacidadResponse {
    incapacitacionID: string;
    empleadoID: string;
    nombreEmpleado: string;
    fechaInicio: string;
    fechaFin: string;
    motivo: string;
    observaciones?: string;
    estadoID: number;
    estado: string;
    totalDias: number;
}