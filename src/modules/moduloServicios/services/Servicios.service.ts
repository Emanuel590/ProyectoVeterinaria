import axios from "axios";
import type { EditarEstadoServicio, ServicioEditar, ServicioRequest, ServicioResponse } from "../Types/serviciosType";

export const AgregarServicios = async (cliente: ServicioRequest): Promise<ServicioResponse> => {
    const url = `${import.meta.env.VITE_API_URL}/Servicios`;
    const { data } = await axios.post<ServicioResponse>(url, cliente);
    return data;
};

export const EditarServicio = async (
  servicioID: number,
  servicio: ServicioEditar
): Promise<ServicioResponse> => {
  const url = `${import.meta.env.VITE_API_URL}/Servicios/${servicioID}`;
  const { data } = await axios.put<ServicioResponse>(url, servicio);
  return data;
};

export const CambiarEstadoServicio = async (
  servicioID: number,
  estado: EditarEstadoServicio
): Promise<ServicioResponse> => {
  const url = `${import.meta.env.VITE_API_URL}/Servicios/estado/${servicioID}`;
  const { data } = await axios.put<ServicioResponse>(url, estado);
  return data;
};