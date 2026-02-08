import axios from 'axios';
import type { Mascota } from '../types/mascota';

const API_URL = import.meta.env.VITE_API_URL;

// Tipo para la respuesta del backend
export interface MascotaAPIResponse {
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

// Tipos para crear/actualizar mascotas
export interface MascotaRequest {
  userID: string;
  nombre: string;
  razaID: number;
  edad: number;
  estadoID: number;
}

export interface MascotaUpdateRequest {
  mascotaID: string;
  nombre: string;
  razaID: number;
  edad: number;
  estadoID: number;
}

// Tipos para verificación de citas
export interface CitaActivaResponse {
  citaID: string;
  userID: string;
  nombreUsuario: string;
  tipo: string;
  nMascotas: number;
  fecha: string;
  servicioID: number;
  nombreServicio: string;
  estadoID: number;
  estado: string;
}

export interface VerificarCitasResponse {
  tieneCitasActivas: boolean;
  citas?: CitaActivaResponse[];
}

/**
 * Mapea la respuesta del API al tipo Mascota del frontend
 */
const mapearMascotaAPI = (apiResponse: MascotaAPIResponse): Mascota => {
  // Mapear EstadoID a estado
  let estadoMascota: "Activa" | "Inactiva" | "Fallecida";
  if (apiResponse.estadoID === 1) {
    estadoMascota = "Activa";
  } else if (apiResponse.estadoID === 2) {
    estadoMascota = "Inactiva";
  } else {
    estadoMascota = "Fallecida";
  }

  return {
    id: apiResponse.mascotaID,
    nombre: apiResponse.nombre,
    especie: apiResponse.nombreEspecie,
    raza: apiResponse.nombreRaza,
    edad: apiResponse.edad,
    clienteId: apiResponse.userID,
    clienteNombre: apiResponse.nombreCliente,
    estado: estadoMascota,
    fechaRegistro: apiResponse.fechaRegistro,
  };
};

export const mascotasService = {
  /**
   * Obtener todas las mascotas con filtro de inactivas
   */
  obtenerTodas: async (incluirInactivas: boolean = false): Promise<Mascota[]> => {
    try {
      console.log('🐾 Obteniendo todas las mascotas', { incluirInactivas });
      const response = await axios.get<MascotaAPIResponse[]>(`${API_URL}/Mascotas`, {
        params: { incluirInactivas }
      });
      console.log('✅ Respuesta del servidor:', response.data);
      
      if (!Array.isArray(response.data)) {
        console.warn('⚠️ La respuesta no es un array, devolviendo array vacío');
        return [];
      }
      
      return response.data.map(mapearMascotaAPI);
    } catch (error) {
      console.error('❌ Error en mascotasService.obtenerTodas:', error);
      throw error;
    }
  },

  /**
   * Obtener una mascota por ID
   */
  obtenerPorID: async (mascotaID: string): Promise<Mascota | null> => {
    try {
      console.log('🐾 Obteniendo mascota por ID:', mascotaID);
      const response = await axios.get<MascotaAPIResponse>(`${API_URL}/Mascotas/${mascotaID}`);
      console.log('✅ Mascota obtenida:', response.data);
      return mapearMascotaAPI(response.data);
    } catch (error) {
      console.error('❌ Error en mascotasService.obtenerPorID:', error);
      return null;
    }
  },

  /**
   * Obtener mascotas por usuario
   */
  obtenerPorUsuario: async (userID: string): Promise<Mascota[]> => {
    try {
      console.log('🐾 Obteniendo mascotas por usuario:', userID);
      const response = await axios.get<MascotaAPIResponse[]>(`${API_URL}/Mascotas/usuario/${userID}`);
      console.log('✅ Mascotas del usuario:', response.data);
      
      if (!Array.isArray(response.data)) {
        console.warn('⚠️ La respuesta no es un array, devolviendo array vacío');
        return [];
      }
      
      return response.data.map(mapearMascotaAPI);
    } catch (error) {
      console.error('❌ Error en mascotasService.obtenerPorUsuario:', error);
      throw error;
    }
  },

  /**
   * Crear una nueva mascota
   */
  crear: async (request: MascotaRequest): Promise<{ mascotaID: string }> => {
    try {
      console.log('🐾 Creando mascota:', request);
      const response = await axios.post<{ mascotaID: string }>(`${API_URL}/Mascotas`, request);
      console.log('✅ Mascota creada:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error en mascotasService.crear:', error);
      throw error;
    }
  },

  /**
   * Actualizar una mascota
   */
  actualizar: async (mascotaID: string, request: MascotaUpdateRequest): Promise<void> => {
    try {
      console.log('🐾 Actualizando mascota:', mascotaID, request);
      await axios.put(`${API_URL}/Mascotas/${mascotaID}`, request);
      console.log('✅ Mascota actualizada');
    } catch (error) {
      console.error('❌ Error en mascotasService.actualizar:', error);
      throw error;
    }
  },

  /**
   * Eliminar una mascota (soft delete)
   */
  eliminar: async (mascotaID: string): Promise<void> => {
    try {
      console.log('🐾 Eliminando mascota:', mascotaID);
      await axios.delete(`${API_URL}/Mascotas/${mascotaID}`);
      console.log('✅ Mascota eliminada');
    } catch (error) {
      console.error('❌ Error en mascotasService.eliminar:', error);
      throw error;
    }
  },

  /**
   * Verificar si el usuario tiene citas activas antes de dar de baja
   */
  verificarCitasAntesDeBaja: async (userID: string): Promise<VerificarCitasResponse> => {
    try {
      console.log('📅 Verificando citas activas del usuario:', userID);
      const response = await axios.get<VerificarCitasResponse>(`${API_URL}/Mascotas/verificar-citas/${userID}`);
      console.log('✅ Resultado verificación:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error en mascotasService.verificarCitasAntesDeBaja:', error);
      throw error;
    }
  },
};
