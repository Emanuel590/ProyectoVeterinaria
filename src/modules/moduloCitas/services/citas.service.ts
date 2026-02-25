import axios from "axios";
import type { CitasRequest, CitasResponse } from "../types/citasInfo";

export const AgregarCitas  = async (cliente: CitasRequest): Promise<CitasResponse> => {
    const url = `${import.meta.env.VITE_API_URL}/Citas`;
    const { data } = await axios.post<CitasResponse>(url, cliente);
    return data;
};




