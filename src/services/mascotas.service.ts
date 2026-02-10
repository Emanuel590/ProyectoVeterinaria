import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export interface Mascota {
  mascotaID: string;
  userID: string;
  nombreCliente: string;
  nombre: string;
  razaID: number;
  nombreRaza: string;
  especieID: number;
  nombreEspecie: string;
  edad: number;
  fechaRegistro: string;
  estadoID: number;
  estado: string;
}

export const mascotasService = {
  obtenerMascotasPorUsuario: async (userID: string): Promise<Mascota[]> => {
    try {
      const response = await axios.get<Mascota[]>(`${API_URL}/Mascotas/usuario/${userID}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener mascotas del usuario:', error);
      throw error;
    }
  },

  obtenerTodasLasMascotas: async (): Promise<Mascota[]> => {
    try {
      const response = await axios.get<Mascota[]>(`${API_URL}/Mascotas`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener todas las mascotas:', error);
      throw error;
    }
  },
};
