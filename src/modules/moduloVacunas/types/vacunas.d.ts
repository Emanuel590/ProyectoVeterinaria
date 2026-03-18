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
  diasParaProximaAplicacion?: number; // Por defecto 30 días en el backend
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
  tipoVacunaNombre: string; // Cambiado de tipoVacuna a tipoVacunaNombre para coincidir con el backend
  fechaAplicacion: string;
  proximaAplicacion: string;
  empleadoID: string;
  nombreEmpleado: string;
  observaciones: string;
  estadoID: number;
  estado: string; // Cambiado de estadoNombre a estado para coincidir con el backend
  estaVencida: boolean;
  diasParaVencer: number;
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

// Request para actualizar vacuna
export interface VacunaUpdateRequest {
  tipoVacunaID: number;
  fechaAplicacion: string;
  diasParaProximaDosis?: number;
  observaciones?: string;
}

export type TipoVacuna = typeof TIPOS_VACUNAS[number];
