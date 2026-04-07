export type InventarioInfo = {
  inventarioID: string;
  nombre: string;
  categoriaID: number;
  nombreCategoria: string;
  stock: number;
  descripcion: string;
  estadoID: number;
  estado: string;
};

export type InventarioRequest = {
  nombre: string;
  categoriaID: number;
  stock: number;
  descripcion: string;
  estadoID: number;
};

export type InventarioUpdateRequest = {
  nombre: string;
  categoriaID: number;
  stock: number;
  descripcion: string;
  estadoID: number;
};

export type EditarEstadoInventario = {
  estadoID: number;
};

export type InventarioPorCategoriaItem = {
  inventarioID: string;
  nombre: string;
  categoriaID: number;
  stock: number;
  descripcion: string;
  tipoVacunaID: number;
};
