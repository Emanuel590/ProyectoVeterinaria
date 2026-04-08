import axios from "axios";
import type { EditarEstado, RazasEditar, RazasRequest, RazasResponse } from "../types/razasType";

export const AgregarRaza = async (raza: RazasRequest): Promise<RazasResponse> => {
    const url = `${import.meta.env.VITE_API_URL}/Razas`;
    const { data } = await axios.post<RazasResponse>(url, raza);
    return data;
};

export const EditarRaza = async (
    razaID: number,
    raza: RazasEditar
): Promise<RazasResponse> => {
    const url = `${import.meta.env.VITE_API_URL}/Razas/${razaID}`;
    const { data } = await axios.put<RazasResponse>(url, raza);
    return data;
};

export const CambiarEstadoRaza = async (
    razaID: number,
    estadoID: EditarEstado
): Promise<RazasResponse> => {
    const url = `${import.meta.env.VITE_API_URL}/Razas/estado/${razaID}`;
    const { data } = await axios.put<RazasResponse>(url, estadoID);
    return data;
};