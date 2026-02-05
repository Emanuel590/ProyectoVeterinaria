import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const historialClinicoService = {
  // NUEVO: Obtener todos los historiales
  obtenerTodos: async () => {
    try {
      console.log('Obteniendo todos los historiales');
      const response = await axios.get(`${API_URL}/HistorialClinico`);
      console.log('Respuesta del servidor:', response.data);
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Error en historialClinicoService.obtenerTodos:', error);
      throw error;
    }
  },

  obtenerPorMascota: async (mascotaId: string) => {
    try {
      const url = `${API_URL}/HistorialClinico/mascota/${mascotaId}`;
      console.log('URL completa:', url);
      const response = await axios.get(url);

      if (response.data && typeof response.data === 'object' && 'datos' in response.data) {
        return Array.isArray(response.data.datos) ? response.data.datos : [];
      }

      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Error en historialClinicoService.obtenerPorMascota:', error);
      throw error;
    }
  },

  crear: async (request: any) => {
    try {
      console.log('Creando historial:', request);
      const response = await axios.post(`${API_URL}/HistorialClinico`, request);
      console.log('Historial creado:', response.data);
      return true;
    } catch (error) {
      console.error('Error en historialClinicoService.crear:', error);
      return false;
    }
  },

  actualizar: async (historialId: string, request: any) => {
    try {
      console.log('Actualizando historial:', historialId, request);
      const response = await axios.put(`${API_URL}/HistorialClinico/${historialId}`, request);
      console.log('Historial actualizado:', response.data);
      return true;
    } catch (error) {
      console.error('Error en historialClinicoService.actualizar:', error);
      return false;
    }
  },

  eliminar: async (historialId: string) => {
    try {
      console.log('Eliminando historial:', historialId);
      const response = await axios.delete(`${API_URL}/HistorialClinico/${historialId}`);
      console.log('Historial eliminado:', response.data);
      return true;
    } catch (error) {
      console.error('Error en historialClinicoService.eliminar:', error);
      return false;
    }
  },
};