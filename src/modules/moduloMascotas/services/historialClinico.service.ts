import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const historialClinicoService = {
  obtenerTodos: async () => {
    try {
      const response = await axios.get(`${API_URL}/HistorialClinico`);
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      throw error;
    }
  },

  obtenerPorMascota: async (mascotaId: string) => {
    try {
      const url = `${API_URL}/HistorialClinico/mascota/${mascotaId}`;
      const response = await axios.get(url);

      if (response.data && typeof response.data === 'object' && 'datos' in response.data) {
        return Array.isArray(response.data.datos) ? response.data.datos : [];
      }

      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      throw error;
    }
  },

  crear: async (request: any) => {
    try {
      await axios.post(`${API_URL}/HistorialClinico`, request);
      return true;
    } catch (error) {
      throw error;
    }
  },

  actualizar: async (historialId: string, request: any) => {
    try {
      await axios.put(`${API_URL}/HistorialClinico/${historialId}`, request);
      return true;
    } catch (error) {
      throw error;
    }
  },

  eliminar: async (historialId: string) => {
    try {
      await axios.delete(`${API_URL}/HistorialClinico/${historialId}`);
      return true;
    } catch (error) {
      return false;
    }
  },
};