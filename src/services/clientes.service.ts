import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export interface Cliente {
  userID: string;
  nombre: string;
  primerApellido: string;
  segundoApellido: string;
  nombreCompleto: string;
  correo: string;
  telefono: string;
  estadoID: number;
  estado: string;
}

export interface ClienteResponse {
  userID: string;
  nombre: string;
  primerApellido: string;
  segundoApellido: string;
  nombreCompleto: string;
  correo: string;
  telefono: string;
  estadoID: number;
  estado: string;
}

export const clientesService = {
  /**
   * Obtener todos los clientes activos
   */
  obtenerClientes: async (): Promise<ClienteResponse[]> => {
    try {
      const response = await axios.get<ClienteResponse[]>(`${API_URL}/Clientes`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener clientes:', error);
      throw error;
    }
  },

  /**
   * Obtener un cliente por su ID
   */
  obtenerClientePorID: async (clienteID: string): Promise<ClienteResponse> => {
    try {
      const response = await axios.get<ClienteResponse>(`${API_URL}/Clientes/${clienteID}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener cliente:', error);
      throw error;
    }
  },
};
