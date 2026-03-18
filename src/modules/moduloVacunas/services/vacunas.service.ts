import axios from "axios";
import type {
  VacunaRequest,
  VacunaResponse,
  TipoVacunaResponse,
  VacunaUpdateRequest,
} from "../types/vacunas";

const API_URL = import.meta.env.VITE_API_URL;

export const vacunasService = {
  /**
   * Obtener catálogo de tipos de vacunas (tabla TipoVacunaTB estática)
   */
  obtenerTiposVacunas: async (): Promise<TipoVacunaResponse[]> => {
    try {
      const response = await axios.get<TipoVacunaResponse[]>(
        `${API_URL}/Vacunas/tipos`,
      );
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      throw error;
    }
  },

  /**
   * Obtener vacunas activas desde inventario (con stock > 0 y categoría Vacuna)
   */
  obtenerTiposVacunasInventario: async (): Promise<TipoVacunaResponse[]> => {
    try {
      const response = await axios.get<TipoVacunaResponse[]>(
        `${API_URL}/Vacunas/tipos-inventario`,
      );
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      throw error;
    }
  },

  /**
   * Agregar una nueva vacuna
   */
  agregar: async (
    request: VacunaRequest,
  ): Promise<{ vacunaMascotaID: string }> => {
    try {
      const response = await axios.post<{ vacunaMascotaID: string }>(
        `${API_URL}/Vacunas`,
        request,
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Obtener todas las vacunas registradas
   */
  obtenerTodas: async (): Promise<VacunaResponse[]> => {
    try {
      const response = await axios.get<VacunaResponse[]>(`${API_URL}/Vacunas`);
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      throw error;
    }
  },

  /**
   * Obtener vacunas de una mascota específica
   */
  obtenerPorMascota: async (mascotaID: string): Promise<VacunaResponse[]> => {
    try {
      const response = await axios.get<VacunaResponse[]>(
        `${API_URL}/Vacunas/mascota/${mascotaID}`,
      );
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      throw error;
    }
  },

  /**
   * Obtener una vacuna por su ID
   */
  obtenerPorID: async (vacunaMascotaID: string): Promise<VacunaResponse> => {
    try {
      const response = await axios.get<VacunaResponse>(
        `${API_URL}/Vacunas/${vacunaMascotaID}`,
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Obtener vacunas vencidas (fecha próxima dosis anterior a hoy)
   */
  obtenerVencidas: async (): Promise<VacunaResponse[]> => {
    try {
      const response = await axios.get<VacunaResponse[]>(
        `${API_URL}/Vacunas/vencidas`,
      );
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      throw error;
    }
  },

  /**
   * Obtener vacunas de todas las mascotas de un cliente
   */
  obtenerPorCliente: async (clienteID: string): Promise<VacunaResponse[]> => {
    try {
      const response = await axios.get<VacunaResponse[]>(
        `${API_URL}/Vacunas/cliente/${clienteID}`,
      );
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      throw error;
    }
  },

  /**
   * Actualizar datos de una vacuna
   */
  actualizar: async (
    vacunaMascotaID: string,
    request: VacunaUpdateRequest,
  ): Promise<void> => {
    try {
      await axios.put(`${API_URL}/Vacunas/${vacunaMascotaID}`, request);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Eliminar una vacuna (soft delete)
   */
  eliminar: async (vacunaMascotaID: string): Promise<boolean> => {
    try {
      await axios.delete(`${API_URL}/Vacunas/${vacunaMascotaID}`);
      return true;
    } catch (error) {
      return false;
    }
  },
};
