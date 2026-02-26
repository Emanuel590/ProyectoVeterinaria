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
  toAPI: (historial: Partial<HistorialClinico>, empleadoID: string, servicioID: number): HistorialClinicoRequest => {
    // Convertir peso y temperatura correctamente
    const pesoNumerico = typeof historial.peso === 'number' && !isNaN(historial.peso) ? historial.peso : 0;
    const temperaturaNumerico = typeof historial.temperatura === 'number' && !isNaN(historial.temperatura) ? historial.temperatura : 0;
    
    // Para registros nuevos generar un UUID (el SP requiere @HistorialID no nulo)
    const historialID = historial.id || crypto.randomUUID();

    return {
      historialID,
      mascotasID: historial.mascotaId!,
      fechaConsulta: historial.fecha ? new Date(historial.fecha).toISOString() : new Date().toISOString(),
      empleadoID: empleadoID,
      peso: pesoNumerico,
      temperatura: temperaturaNumerico,
      servicioID: servicioID,
      archivos: historial.archivos?.[0] || undefined,
      observaciones: historial.observaciones || historial.diagnostico || '',
      estadoID: 1, // 1 = Activo
    };
  }
};
