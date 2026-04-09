export type Facturas = {
  fecha: string;
  monto: number;
  detalle: string;
    estado?: string;

};

export type FacturasRequest = Facturas & {
  userID: string;
  estadoID: number;
};

export type FacturasResponse = Facturas & {
  facturaID: string;
  userID?: string;
  usuario: string;
  estadoID?: number;
  estado: string;
};

export type FacturasUpdate = Facturas & {
  userID: string;
  estadoID: number;
};

export type EstadoEditarFac = {
  estadoID: number;
};

export type UsuarioOption = {
  userID: string;
  nombre: string;
  primerApellido?: string;
  segundoApellido?: string;
  correo?: string;
};