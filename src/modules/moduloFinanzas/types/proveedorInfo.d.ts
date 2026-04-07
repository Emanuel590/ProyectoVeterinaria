export type Proveedor = {
  precio: number;
  cantidad: number;
  numero: string;
  email: string;
  pagado: number;
  fechaCompra: string;
};

export type ProveedorRequest = {
  inventarioID: string;
  precio: number;
  cantidad: number;
  numero: string;
  email: string;
  fechaCompra: string;
  pagado: number;
  estadoID: number;
  proveedorID?: string;
};

export type ProveedorResponse = Proveedor & {
  proveedorID: string;
  estado: string;
  inventarioID: string;
  nombreInventario: string;
};

export type EstadoEditarProv = {
  estadoID: number;
};

export type ProveedorUpdate = {
  inventarioID: string;
  precio: number;
  cantidad: number;
  numero: string;
  email: string;
  fechaCompra: string;
  pagado: number;
  estadoID: number;
};