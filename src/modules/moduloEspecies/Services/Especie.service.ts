import axios from "axios";
import type { EspeciesRequest, EspeciesResponse } from "../types/EspeciesType";

export const AgregarEspecies= async (cliente: EspeciesRequest): Promise<EspeciesResponse> => {
    const url = `${import.meta.env.VITE_API_URL}/Especies`;
    const { data } = await axios.post<EspeciesResponse>(url, cliente);
    return data;
};