import axios from "axios";
import type { EstadoEditarFac, FacturasResponse } from "../../types/tableFacInfo";

export const EditarFacturaEstado = async (
    FacturaID: string,
    EstadoID: EstadoEditarFac
): Promise<FacturasResponse> => {
    const url = `${import.meta.env.VITE_API_URL}/Facturas/Estado/${FacturaID}`;
    const { data } = await axios.put<FacturasResponse>(url, EstadoID);
    return data;
};
