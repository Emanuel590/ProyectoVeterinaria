import axios from "axios";
import type { ExpedienteDocumento, NuevoDocumentoRequest } from "../types/expedienteDocumento";

const API_URL = import.meta.env.VITE_API_URL;

export const expedienteDocumentoService = {

    obtenerPorMascota: async (mascotaID: string): Promise<ExpedienteDocumento[]> => {
        const { data } = await axios.get<ExpedienteDocumento[]>(
            `${API_URL}/ExpedienteDocumentos/mascota/${mascotaID}`
        );
        return Array.isArray(data) ? data : [];
    },

    agregar: async (request: NuevoDocumentoRequest): Promise<{ documentoID: string }> => {
        const { data } = await axios.post<{ documentoID: string }>(
            `${API_URL}/ExpedienteDocumentos`,
            { ...request, estadoID: request.estadoID ?? 1 }
        );
        return data;
    },

    eliminar: async (documentoID: string): Promise<void> => {
        await axios.delete(`${API_URL}/ExpedienteDocumentos/${documentoID}`);
    },
};