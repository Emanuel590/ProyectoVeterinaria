// Tipos que coinciden con el backend

export interface HistorialClinicoRequest {
  historialID?: string;
  mascotasID: string;
  fechaConsulta: string;
  empleadoID: string;
  peso: number;
  temperatura: number;
  servicioID: number;
  archivos?: string;
  observaciones?: string;
  estadoID: number;
}

export interface HistorialClinicoResponse {
  historialID: string;
  mascotasID: string;
  fechaConsulta: string;
  empleadoID: string;
  peso: number;
  temperatura: number;
  servicioID: number;
  archivos?: string;
  observaciones?: string;
  estadoID: number;
  nombreMascota?: string;
  nombreEmpleado?: string;
  nombreServicio?: string;
  nombreEstado?: string;
}

// Tipo para mapear
export interface HistorialClinicoMapper {
  fromAPI: (response: HistorialClinicoResponse) => import('./mascota').HistorialClinico;
  toAPI: (historial: Partial<import('./mascota').HistorialClinico>) => HistorialClinicoRequest;
}
