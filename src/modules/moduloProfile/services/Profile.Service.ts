import axios from "axios";
import type { EditarContrasena, EditarCorreo, EditarTelefono } from "../types/citasInfo";

export const EditarTelefonoAsync = async (
    userID: string,
    cliente: EditarTelefono
): Promise<EditarTelefono> => {
    const url = `${import.meta.env.VITE_API_URL}/Clientes/EditarTelefono/${userID}`;
    const { data } = await axios.put<EditarTelefono>(url, cliente);
    return data;
};

export const EditarCorreoAsync = async (
    userID: string,
    cliente: EditarCorreo
): Promise<EditarCorreo> => {
    const url = `${import.meta.env.VITE_API_URL}/Clientes/EditarCorreo/${userID}`;
    const { data } = await axios.put<EditarCorreo>(url, cliente);
    return data;
};

export const EditarContrasenaAsync = async (
    userID: string,
    cliente: EditarContrasena
): Promise<EditarContrasena> => {
    const url = `${import.meta.env.VITE_API_URL}/Clientes/EditarContrasena/${userID}`;
    const { data } = await axios.put<EditarContrasena>(url, cliente);
    return data;
};