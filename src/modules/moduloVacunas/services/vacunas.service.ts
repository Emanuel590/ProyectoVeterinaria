import axios from 'axios';
import type { VacunaRequest, VacunaResponse, TipoVacunaResponse } from '../types/vacunas';

const API_URL = import.meta.env.VITE_API_URL;

export const vacunasService = {
  /**
   * Obtener catálogo de tipos de vacunas
   */
  obtenerTiposVacunas: async (): Promise<TipoVacunaResponse[]> => {
    try {
      console.log('Obteniendo tipos de vacunas');
      const response = await axios.get<TipoVacunaResponse[]>(`${API_URL}/Vacunas/tipos`);
      console.log('Tipos de vacunas:', response.data);
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Error en vacunasService.obtenerTiposVacunas:', error);
      throw error;
    }
  },

  /**
   * Agregar una nueva vacuna
   */
  agregar: async (request: VacunaRequest): Promise<{ vacunaMascotaID: string }> => {
    try {
      console.log('Agregando vacuna:', request);
      const response = await axios.post<{ vacunaMascotaID: string }>(`${API_URL}/Vacunas`, request);
      console.log('Vacuna agregada:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error en vacunasService.agregar:', error);
      throw error;
    }
  },

  /**
   * Obtener todas las vacunas registradas
   */
  obtenerTodas: async (): Promise<VacunaResponse[]> => {
    try {
      console.log('Obteniendo todas las vacunas');
      const response = await axios.get<VacunaResponse[]>(`${API_URL}/Vacunas`);
      console.log('Respuesta del servidor:', response.data);
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Error en vacunasService.obtenerTodas:', error);
      throw error;
    }
  },

  /**
   * Obtener vacunas de una mascota específica
   */
  obtenerPorMascota: async (mascotaID: string): Promise<VacunaResponse[]> => {
    try {
      const url = `${API_URL}/Vacunas/mascota/${mascotaID}`;
      console.log('Obteniendo vacunas por mascota:', url);
      const response = await axios.get<VacunaResponse[]>(url);
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Error en vacunasService.obtenerPorMascota:', error);
      throw error;
    }
  },

  /**
   * Obtener una vacuna por su ID
   */
  obtenerPorID: async (vacunaMascotaID: string): Promise<VacunaResponse> => {
    try {
      const url = `${API_URL}/Vacunas/${vacunaMascotaID}`;
      console.log('Obteniendo vacuna por ID:', url);
      const response = await axios.get<VacunaResponse>(url);
      return response.data;
    } catch (error) {
      console.error('Error en vacunasService.obtenerPorID:', error);
      throw error;
    }
  },

  /**
   * Obtener vacunas vencidas (fecha próxima dosis anterior a hoy)
   */
  obtenerVencidas: async (): Promise<VacunaResponse[]> => {
    try {
      console.log('Obteniendo vacunas vencidas');
      const response = await axios.get<VacunaResponse[]>(`${API_URL}/Vacunas/vencidas`);
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Error en vacunasService.obtenerVencidas:', error);
      throw error;
    }
  },

  /**
   * Obtener vacunas de todas las mascotas de un cliente
   */
  obtenerPorCliente: async (clienteID: string): Promise<VacunaResponse[]> => {
    try {
      const url = `${API_URL}/Vacunas/cliente/${clienteID}`;
      console.log('Obteniendo vacunas por cliente:', url);
      const response = await axios.get<VacunaResponse[]>(url);
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Error en vacunasService.obtenerPorCliente:', error);
      throw error;
    }
  },

  /**
   * Eliminar una vacuna (soft delete)
   */
  eliminar: async (vacunaMascotaID: string): Promise<boolean> => {
    try {
      console.log('Eliminando vacuna:', vacunaMascotaID);
      const response = await axios.delete(`${API_URL}/Vacunas/${vacunaMascotaID}`);
      console.log('Vacuna eliminada:', response.data);
      return true;
    } catch (error) {
      console.error('Error en vacunasService.eliminar:', error);
      return false;
    }
  },
};
