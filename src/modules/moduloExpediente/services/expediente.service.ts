import axios from "axios";
import type { HistorialClinicoRequest, HistorialClinicoResponse } from "../../moduloMascotas/types/historialClinicoAPI";
import type { ExpedienteHistorial } from "../types/expediente";

const API_URL = import.meta.env.VITE_API_URL;

// Mapea respuesta de API al tipo del módulo
const fromAPI = (r: HistorialClinicoResponse): ExpedienteHistorial => ({
    id: r.historialID,
    mascotaId: r.mascotasID,
    mascotaNombre: r.nombreMascota ?? "Sin nombre",
    fecha: new Date(r.fechaConsulta).toISOString().split("T")[0],
    tipo: r.nombreServicio?.toLowerCase().includes("vacun")
        ? "Vacuna"
        : r.nombreServicio?.toLowerCase().includes("tratamiento")
        ? "Tratamiento"
        : "Consulta",
    diagnostico: r.observaciones ?? "Sin diagnóstico",
    veterinario: r.nombreEmpleado ?? "N/A",
    peso: r.peso,
    temperatura: r.temperatura,
    observaciones: r.observaciones,
    archivos: r.archivos ? [r.archivos] : [],
    servicioID: r.servicioID,
    nombreServicio: r.nombreServicio,
});

export const expedienteService = {

    obtenerPorMascota: async (mascotaId: string): Promise<ExpedienteHistorial[]> => {
        const { data } = await axios.get<HistorialClinicoResponse[]>(
            `${API_URL}/HistorialClinico/mascota/${mascotaId}`
        );
        return Array.isArray(data) ? data.map(fromAPI) : [];
    },

    crear: async (request: HistorialClinicoRequest): Promise<boolean> => {
        await axios.post(`${API_URL}/HistorialClinico`, request);
        return true;
    },

    actualizar: async (id: string, request: HistorialClinicoRequest): Promise<boolean> => {
        await axios.put(`${API_URL}/HistorialClinico/${id}`, request);
        return true;
    },

    eliminar: async (id: string): Promise<boolean> => {
        await axios.delete(`${API_URL}/HistorialClinico/${id}`);
        return true;
    },
};