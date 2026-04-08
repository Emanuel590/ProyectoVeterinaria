import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export interface ServicioDetallado {
  servicioID: number;
  nombre: string;
  estadoID: number;
  estadoNombre: string;
  descripcion: string;
  requierePreAprobacion: boolean;
  notaRestriccion?: string;
  duracionEstimadaMinutos: number;
  precioEstimado: number;
}

export interface Disponibilidad {
  disponible: boolean;
  citasEnHorario: number;
  capacidadMaxima: number;
  rangoInicio: string;
  rangoFin: string;
}

export interface CitaDetallada {
  citaID: string;
  userID: string;
  nombreUsuario: string;
  tipoNombre: string;
  nombreMascota: string;
  fecha: string;
  servicioID: number;
  nombreServicio: string;
  estadoID: number;
  nombreEstado: string;
  esPasada: boolean;
  esProxima: boolean;
}

export interface CrearCitaRequest {
  userID: string;
  tipo: number;
  mascotaID?: string;
  nMascotas: number;
  fecha: string;
  servicioID: number;
  estadoID: number;
}

export const serviciosClienteService = {
  // Obtener catálogo de servicios disponibles
  obtenerServiciosDisponibles: async (): Promise<ServicioDetallado[]> => {
    try {
      const response = await axios.get<ServicioDetallado[]>(
        `${API_URL}/Servicios/disponibles`,
      );
      return response.data;
    } catch (error) {
      console.error("Error al obtener servicios disponibles:", error);
      throw error;
    }
  },

  // Validar disponibilidad de cita
  validarDisponibilidad: async (
    fecha: string,
    servicioID: number,
  ): Promise<Disponibilidad> => {
    try {
      const response = await axios.get<Disponibilidad>(
        `${API_URL}/Servicios/validar-disponibilidad`,
        {
          params: { fecha, servicioID },
        },
      );
      return response.data;
    } catch (error) {
      console.error("Error al validar disponibilidad:", error);
      throw error;
    }
  },

  // Obtener citas del usuario
  obtenerMisCitas: async (userID: string): Promise<CitaDetallada[]> => {
    try {
      const response = await axios.get<CitaDetallada[]>(
        `${API_URL}/Citas/usuario/${userID}`,
      );
      return response.data;
    } catch (error) {
      console.error("Error al obtener mis citas:", error);
      throw error;
    }
  },

  // Crear nueva cita
  crearCita: async (cita: CrearCitaRequest): Promise<string> => {
    try {
      const response = await axios.post<string>(`${API_URL}/Citas`, cita);
      return response.data;
    } catch (error) {
      console.error("Error al crear cita:", error);
      throw error;
    }
  },
};
