export type CategoriaInfo = {
  categoriaID: number;
  nombre: string;
  estadoID: number;
  estado: string;
};

export type CategoriaRequest = {
  nombre: string;
  estadoID: number;
};

export type EditarEstadoCategoria = {
  estadoID: number;
};
