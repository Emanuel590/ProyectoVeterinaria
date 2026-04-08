// Tipos del módulo de Gestión de Expediente

export type TipoConsulta = "Consulta" | "Tratamiento" | "Vacuna";

export interface ExpedienteHistorial {
    id: string;
    mascotaId: string;
    mascotaNombre: string;
    fecha: string;
    tipo: TipoConsulta;
    diagnostico: string;
    veterinario: string;
    peso?: number;
    temperatura?: number;
    observaciones?: string;
    archivos?: string[];
    servicioID?: number;
    nombreServicio?: string;
}

export interface NuevaConsultaForm {
    mascotaId: string;
    fecha: string;
    tipo: TipoConsulta;
    diagnostico: string;
    peso: string;
    temperatura: string;
    observaciones: string;
    servicioID: string;
    archivo?: File | null;
}

export interface FiltrosExpediente {
    tipo: TipoConsulta | "Todos";
    busqueda: string;
}