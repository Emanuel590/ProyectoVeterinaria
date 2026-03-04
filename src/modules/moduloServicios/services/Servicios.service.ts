import axios from "axios";

export const AgregarServicios = async (cliente: ServicioRequest): Promise<ServicioResponse> => {
    const url = `${import.meta.env.VITE_API_URL}/Servicios`;
    const { data } = await axios.post<ServicioResponse>(url, cliente);
    return data;
};