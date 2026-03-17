import axios from "axios";
import type { ClienteRequest, ClienteResponse } from "../../moduloClientes/types/clientesinfo";

export const AgregarCliente = async (cliente: ClienteRequest): Promise<ClienteResponse> => {
    const url = `${import.meta.env.VITE_API_URL}/Clientes`;
    const { data } = await axios.post<ClienteResponse>(url, cliente);
    return data;
};