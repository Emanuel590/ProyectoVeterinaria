import axios from "axios";
import type {
  FacturasRequest,
  FacturasResponse,
  EstadoEditarFac,
  UsuarioOption,
  FacturasUpdate,
} from "../../types/tableFacInfo";

const API = import.meta.env.VITE_API_URL;

export const AgregarFactura = async (
  data: FacturasRequest
): Promise<string> => {
  const { data: res } = await axios.post<string>(`${API}/Facturas`, data);
  return res;
};

export const ObtenerUsuariosFactura = async (): Promise<UsuarioOption[]> => {
  const { data } = await axios.get<UsuarioOption[]>(`${API}/Clientes`);
  return data;
};

export const ObtenerFacturas = async (): Promise<FacturasResponse[]> => {
  const { data } = await axios.get<FacturasResponse[]>(`${API}/Facturas`);
  return data;
};

export const EditarFacturaEstado = async (
  facturaID: string,
  estadoID: EstadoEditarFac
): Promise<string> => {
  const { data } = await axios.put<string>(
    `${API}/Facturas/Estado/${facturaID}`,
    estadoID
  );
  return data;
};

export const EditarFactura = async (
  facturaID: string,
  data: FacturasUpdate
): Promise<string> => {
  const { data: res } = await axios.put<string>(
    `${API}/Facturas/${facturaID}`,
    data
  );
  return res;
};

