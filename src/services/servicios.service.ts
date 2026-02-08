// Service para manejar servicios básicos (ServiciosTB)
const API_URL = import.meta.env.VITE_API_URL || 'https://localhost:7294/api';

export interface Servicio {
  servicioID: number;
  nombre: string;
  estadoID: number;
  estadoNombre: string;
}

export interface HorarioDisponible {
  hora: string;
  citasEnHorario: number;
  disponible: boolean;
}

export const serviciosService = {
  // Obtener servicios activos de ServiciosTB
  async obtenerServiciosActivos(): Promise<Servicio[]> {
    try {
      const response = await fetch(`${API_URL}/Servicios/activos`);
      if (!response.ok) {
        throw new Error('Error al obtener servicios activos');
      }
      return await response.json();
    } catch (error) {
      console.error('Error en obtenerServiciosActivos:', error);
      throw error;
    }
  },

  // Obtener horarios disponibles por fecha
  async obtenerHorariosDisponiblesPorFecha(fecha: string): Promise<HorarioDisponible[]> {
    try {
      const response = await fetch(`${API_URL}/Servicios/horarios-disponibles?fecha=${fecha}`);
      if (!response.ok) {
        throw new Error('Error al obtener horarios disponibles');
      }
      return await response.json();
    } catch (error) {
      console.error('Error en obtenerHorariosDisponiblesPorFecha:', error);
      throw error;
    }
  },
};
