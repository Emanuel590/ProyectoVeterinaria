import axios from "axios";
import type { CitasRequest, CitasResponse, EstadoEditar } from "../types/citasInfo";

export const AgregarCitas  = async (cliente: CitasRequest): Promise<CitasResponse> => {
    const url = `${import.meta.env.VITE_API_URL}/Citas`;
    const { data } = await axios.post<CitasResponse>(url, cliente);
    return data;
};

export const EditarCitaEstado = async (
    citaID: string,
    EstadoID: EstadoEditar
): Promise<CitasResponse> => {
    const url = `${import.meta.env.VITE_API_URL}/Citas/Estado/${citaID}`;
    const { data } = await axios.put<CitasResponse>(url, EstadoID);
    return data;
};


