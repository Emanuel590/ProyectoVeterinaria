export type Servicio = {
  nombre: string;
  precio: number;
};

export interface ServicioRequest extends Servicio {
  estadoID: number;
}

export interface ServicioResponse extends Servicio {
  servicioID: number;
  estado: string;
}

export type ServicioEditar = {
  nombre: string;
  precio: number;
};

export type EditarEstadoServicio = {
  estadoID: number;
};