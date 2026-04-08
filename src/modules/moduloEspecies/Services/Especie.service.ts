import axios from "axios";
import type { Especies, EspeciesEstado, EspeciesRequest, EspeciesResponse } from "../types/EspeciesType";

export const AgregarEspecies= async (cliente: EspeciesRequest): Promise<EspeciesResponse> => {
    const url = `${import.meta.env.VITE_API_URL}/Especies`;
    const { data } = await axios.post<EspeciesResponse>(url, cliente);
    return data;
};

export const EditarEspecies = async (
    EspecieID: number,
    Especie: Especies
): Promise<EspeciesResponse> => {
    const url = `${import.meta.env.VITE_API_URL}/Especies/${EspecieID}`;
    const { data } = await axios.put<EspeciesResponse>(url, Especie);
    return data;
};
export const CambiarEstadoEspecie = async (
    especieID: number,
    EstadoID: EspeciesEstado
): Promise<EspeciesResponse> => {
    const url = `${import.meta.env.VITE_API_URL}/Especies/estado/${especieID}`;
    const { data } = await axios.put<EspeciesResponse>(url, EstadoID);
    return data;
};