import axios from "axios";
import type {
  ProveedorRequest,
  Proveedor,
  EstadoEditarProv,
  ProveedorResponse,
  ProveedorUpdate,
} from "../../types/proveedorInfo";
import type { InventarioResponse } from "../../types/inventarioInfo";

const API = import.meta.env.VITE_API_URL;

export const AgregarProveedor = async (
  data: ProveedorRequest
): Promise<ProveedorResponse> => {
  const { data: res } = await axios.post<ProveedorResponse>(
    `${API}/Proveedor`,
    data
  );
  return res;
};

export const EditarProveedorEstado = async (
  proveedorID: string,
  estadoID: EstadoEditarProv
): Promise<ProveedorResponse> => {
  const url = `${API}/Proveedor/Estado/${proveedorID}`;
  const { data } = await axios.put<ProveedorResponse>(url, estadoID);
  return data;
};

export const ObtenerInventario = async (): Promise<InventarioResponse[]> => {
  const { data } = await axios.get<InventarioResponse[]>(`${API}/Inventario`);
  return data;
};

export const EditarProveedor = async (
  proveedorID: string,
  data: ProveedorUpdate
): Promise<ProveedorResponse> => {
  const { data: res } = await axios.put<ProveedorResponse>(
    `${API}/Proveedor/${proveedorID}`,
    data
  );
  return res;
};