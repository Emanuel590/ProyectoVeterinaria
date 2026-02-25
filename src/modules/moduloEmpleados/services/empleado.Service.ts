import axios from "axios";
import type { EmpleadosRequest, EmpleadosResponse, UserIDResponse } from "../types/empleadoType";

export const agregarEmpleado = async (empleado: EmpleadosRequest) => {
    const url = `${import.meta.env.VITE_API_URL}/Empleados`;
    const { data } = await axios.post<EmpleadosResponse>(url, empleado);
    return data;
}

export const obtenerUserID = async (id : string) => {
    const url = `${import.meta.env.VITE_API_URL}/Empleados/obtenerUserID?id=${id}`;
    const { data } = await axios.get<UserIDResponse>(url);
    return data;
}  