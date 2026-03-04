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
        { servicioID: 3, nombre: 'Castración / Esterilización', estadoID: 1 },
        { servicioID: 4, nombre: 'Baño y Peluquería', estadoID: 1 },
        { servicioID: 5, nombre: 'Desparasitación', estadoID: 1 },
        { servicioID: 6, nombre: 'Cirugía', estadoID: 1 },
        { servicioID: 7, nombre: 'Odontología', estadoID: 1 },
        { servicioID: 8, nombre: 'Hospitalización', estadoID: 1 },
        { servicioID: 9, nombre: 'Emergencias', estadoID: 1 },
        { servicioID: 10, nombre: 'Control de Peso', estadoID: 1 },
      ];
    }
  },
};
