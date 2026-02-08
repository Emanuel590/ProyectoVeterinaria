// Tipos que coinciden con el backend de Vacunas

// Tipo de vacuna del catálogo
export interface TipoVacunaResponse {
  tipoVacunaID: number;
  nombre: string;
  estadoID: number;
}

// Request para agregar una nueva vacuna
export interface VacunaRequest {
  mascotaID: string;
  tipoVacunaID: number;
  fechaAplicacion: string;
  empleadoID: string;
  observaciones?: string;
  estadoID: number;
}

// Response completa de una vacuna
export interface VacunaResponse {
  vacunaMascotaID: string;
  mascotaID: string;
  nombreMascota: string;
  tipoVacunaID: number;
  tipoVacuna: string;
  fechaAplicacion: string;
  proximaAplicacion: string;
  empleadoID: string;
  nombreEmpleado: string;
  observaciones: string;
  estadoID: number;
  estadoNombre: string;
  estadoVacuna: 'Vigente' | 'Próxima a vencer' | 'Vencida';
}

export interface VacunaPorMascotaResponse {
  mascotaID: string;
  nombreMascota?: string;
  tieneVacunasVencidas: boolean;
  vacunas?: VacunaResponse[];
}

// Tipo para el formulario de agregar vacuna
export interface VacunaFormData {
  mascotaID: string;
  tipoVacunaID: number;
  fechaAplicacion: Date;
  empleadoID: string;
  observaciones: string;
  estadoID: number;
}

export type TipoVacuna = typeof TIPOS_VACUNAS[number];
