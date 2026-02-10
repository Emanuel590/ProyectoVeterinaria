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
      // Por ahora usamos servicios hardcodeados hasta crear el endpoint en el backend
      // En el futuro esto se obtendrá de: axios.get(`${API_URL}/Servicios`)
      return [
        { servicioID: 4, nombre: 'Consulta General', estadoID: 1 },
        { servicioID: 5, nombre: 'Control Rutinario', estadoID: 1 },
        { servicioID: 6, nombre: 'Emergencia', estadoID: 1 },
        { servicioID: 7, nombre: 'Seguimiento', estadoID: 1 },
        { servicioID: 8, nombre: 'Cirugía', estadoID: 1 },
        { servicioID: 9, nombre: 'Vacunación', estadoID: 1 },
        { servicioID: 10, nombre: 'Desparasitación', estadoID: 1 },
        { servicioID: 11, nombre: 'Tratamiento', estadoID: 1 },
      ];
    } catch (error) {
      console.error('Error al obtener servicios:', error);
      throw error;
    }
  },
};
