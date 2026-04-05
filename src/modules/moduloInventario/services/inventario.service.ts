import axios from "axios";
import type {
  InventarioRequest,
  InventarioUpdateRequest,
  EditarEstadoInventario,
  InventarioInfo,
  InventarioPorCategoriaItem,
} from "../types/inventarioType";
import type {
  CategoriaRequest,
  EditarEstadoCategoria,
  CategoriaInfo,
} from "../types/categoriaType";

const API = import.meta.env.VITE_API_URL;

export const AgregarInventario = async (
  data: InventarioRequest,
): Promise<InventarioInfo> => {
  const { data: res } = await axios.post<InventarioInfo>(
    `${API}/Inventario`,
    data,
  );
  return res;
};

export const EditarInventario = async (
  inventarioID: string,
  data: InventarioUpdateRequest,
): Promise<InventarioInfo> => {
  const { data: res } = await axios.put<InventarioInfo>(
    `${API}/Inventario/${inventarioID}`,
    data,
  );
  return res;
};

export const EditarEstadoInventarioService = async (
  inventarioID: string,
  data: EditarEstadoInventario,
): Promise<void> => {
  await axios.put(`${API}/Inventario/Estado/${inventarioID}`, data);
};

export const AgregarCategoria = async (
  data: CategoriaRequest,
): Promise<CategoriaInfo> => {
  const { data: res } = await axios.post<CategoriaInfo>(
    `${API}/Inventario/Categorias`,
    data,
  );
  return res;
};

export const EditarCategoriaService = async (
  categoriaID: number,
  data: CategoriaRequest,
): Promise<CategoriaInfo> => {
  const { data: res } = await axios.put<CategoriaInfo>(
    `${API}/Inventario/Categorias/${categoriaID}`,
    data,
  );
  return res;
};

export const EditarEstadoCategoriaService = async (
  categoriaID: number,
  data: EditarEstadoCategoria,
): Promise<void> => {
  await axios.put(`${API}/Inventario/Categorias/Estado/${categoriaID}`, data);
};

export const EliminarInventarioService = async (
  inventarioID: string,
): Promise<void> => {
  await axios.delete(`${API}/Inventario/${inventarioID}`);
};

export const ObtenerInventarioPorCategoria = async (
  categoriaID: number,
): Promise<InventarioPorCategoriaItem[]> => {
  const { data: res } = await axios.get<InventarioPorCategoriaItem[]>(
    `${API}/Inventario/PorCategoria/${categoriaID}`,
  );
  return res;
};
