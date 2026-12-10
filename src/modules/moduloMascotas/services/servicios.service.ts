import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export interface Servicio {
  servicioID: number;
  nombre: string;
  estadoID: number;
}

export const serviciosService = {
  obtenerActivos: async (): Promise<Servicio[]> => {
    try {
      const response = await axios.get<Servicio[]>(`${API_URL}/Servicios/activos`);
      return response.data;
    } catch (error) {
      // Fallback con IDs reales de la BD en caso de error de conexión
      return [
        { servicioID: 1, nombre: 'Consulta General', estadoID: 1 },
        { servicioID: 2, nombre: 'Vacunación', estadoID: 1 },
        { servicioID: 3, nombre: 'Cirugía', estadoID: 1 },
      ];
    }
  },
};
