import axios from "axios";
import type { IncapacidadRequest, IncapacidadResponse } from "../types/empleadoType";

const API_URL = import.meta.env.VITE_API_URL;

// CA-1: Registrar incapacidad — actualiza el estado del empleado a "Baja Temporal" en la BD
export const registrarIncapacidadAPI = async (
    datos: IncapacidadRequest
): Promise<{ incapacitacionID: string }> => {
    try {
        const { data } = await axios.post<{ incapacitacionID: string }>(
            `${API_URL}/Incapacidades`,
            datos
        );
        return data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.data?.message) {
            throw new Error(error.response.data.message);
        }
        throw new Error("Error al registrar la incapacidad");
    }
};

// Obtener historial de incapacidades de un empleado
export const obtenerIncapacidadesPorEmpleado = async (
    empleadoID: string
): Promise<IncapacidadResponse[]> => {
    try {
        const { data } = await axios.get<IncapacidadResponse[]>(
            `${API_URL}/Incapacidades/empleado/${empleadoID}`
        );
        return data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.data?.message) {
            throw new Error(error.response.data.message);
        }
        throw new Error("Error al obtener las incapacidades");
    }
};