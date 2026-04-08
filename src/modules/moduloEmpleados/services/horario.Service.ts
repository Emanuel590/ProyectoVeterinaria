import axios from "axios";
import type { HorarioRequest, HorarioResponse } from "../types/horarioType";

const API_URL = import.meta.env.VITE_API_URL;

export const agregarHorario = async (datos: HorarioRequest): Promise<{ horarioID: string }> => {
    try {
        const { data } = await axios.post<{ horarioID: string }>(`${API_URL}/Horarios`, datos);
        return data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.data?.message)
            throw new Error(error.response.data.message);
        throw new Error("Error al agregar el horario");
    }
};

export const obtenerHorariosPorEmpleado = async (empleadoID: string): Promise<HorarioResponse[]> => {
    try {
        const { data } = await axios.get<HorarioResponse[]>(`${API_URL}/Horarios/empleado/${empleadoID}`);
        return data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.data?.message)
            throw new Error(error.response.data.message);
        throw new Error("Error al obtener los horarios");
    }
};

export const eliminarHorario = async (horarioID: string): Promise<void> => {
    try {
        await axios.delete(`${API_URL}/Horarios/${horarioID}`);
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.data?.message)
            throw new Error(error.response.data.message);
        throw new Error("Error al eliminar el horario");
    }
};