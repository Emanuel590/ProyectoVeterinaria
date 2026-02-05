import type { HistorialClinicoResponse, HistorialClinicoRequest } from '../types/historialClinicoAPI';
import type { HistorialClinico } from '../types/mascota';

export const historialMapper = {
  // Convierte de API Response a tipo del frontend
  fromAPI: (response: HistorialClinicoResponse): HistorialClinico => ({
    id: response.historialID,
    mascotaId: response.mascotasID,
    fecha: new Date(response.fechaConsulta).toISOString().split('T')[0],
    tipo: response.nombreServicio?.includes('Vacuna') ? 'Vacuna' : 
          response.nombreServicio?.includes('Tratamiento') ? 'Tratamiento' : 'Consulta',
    diagnostico: response.observaciones || 'Sin diagnóstico',
    veterinario: response.nombreEmpleado || 'N/A',
    peso: response.peso,
    temperatura: response.temperatura,
    observaciones: response.observaciones,
    archivos: response.archivos ? [response.archivos] : [],
  }),

  // Convierte de tipo del frontend a API Request
  toAPI: (historial: Partial<HistorialClinico>, empleadoID: string, servicioID: number): HistorialClinicoRequest => ({
    historialID: historial.id,
    mascotasID: historial.mascotaId!,
    fechaConsulta: historial.fecha ? new Date(historial.fecha).toISOString() : new Date().toISOString(),
    empleadoID: empleadoID,
    peso: historial.peso || 0,
    temperatura: historial.temperatura || 0,
    servicioID: servicioID,
    archivos: historial.archivos?.[0] || '',
    observaciones: historial.observaciones || historial.diagnostico || '',
    estadoID: 1, // 1 = Activo
  }),
};
