export type Proveedor = {
  producto: string | null;
  precio: number;
  cantidad: number;
  numero: number;
  email: string | null;
  fechaCompra: string;        
  fechaPago: string | null;  
  pagado: number;            
};

export type ProveedorRequest = Proveedor & {
  estadoID: number;
};

export type ProveedorResponse = Proveedor & {
  proveedorID: string;
  estado?: string | null;
};