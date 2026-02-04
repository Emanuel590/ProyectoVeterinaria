import axios from "axios"
import type { ClienteEditAdmin, ClienteEditEstado, ClienteRequest, ClienteResponse } from "../types/clientesinfo"


export const AgregarCliente = async (cliente: ClienteRequest): Promise<ClienteResponse> => {
    const url = `${import.meta.env.VITE_API_URL}/Clientes`;
    const { data } = await axios.post<ClienteResponse>(url, cliente);
    return data;
};

export const EditarCliente = async (
    userID: string,
    cliente: ClienteEditAdmin
): Promise<ClienteResponse> => {
    const url = `${import.meta.env.VITE_API_URL}/Clientes/${userID}`;
    const { data } = await axios.put<ClienteResponse>(url, cliente);
    return data;
};

export const EditarClienteEstado = async (
    userID: string,
    EstadoID: ClienteEditEstado
): Promise<ClienteResponse> => {
    const url = `${import.meta.env.VITE_API_URL}/Clientes/Estado/${userID}`;
    const { data } = await axios.put<ClienteResponse>(url, EstadoID);
    return data;
};
