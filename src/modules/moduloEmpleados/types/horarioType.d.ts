export type TipoTurno = "Mañana" | "Tarde" | "Noche" | "Completo";

export interface HorarioRequest {
    empleadoID: string;
    fecha: string;
    horaInicio: string;
    horaFin: string;
    tipo: TipoTurno;
    descripcion?: string;
}

export interface HorarioResponse {
    horarioID: string;
    empleadoID: string;
    nombreEmpleado: string;
    fecha: string;
    horaInicio: string;
    horaFin: string;
    tipo: string;
    descripcion?: string;
}