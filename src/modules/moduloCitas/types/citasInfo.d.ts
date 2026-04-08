
export type Citas = {
    fecha: string,
}

export type CitasRequest = Citas & {
    userID: string,
    tipo: number,
    servicioID: number,
    mascotaID: string,
    estadoID: number,
}

export type CitasResponse = Citas & {
    citaID: string,
    usuario: string,
    tipoNombre: string,
    nombreMascota: string,
    servicio: string,
    estado: string,
}

export type CitaEstado =
    {
        tipo: number
        fecha: string
        servicioID: number
        mascotaID: string
    }

export interface CitasResponseTotal {
    citaID: string;
    userID: string;
    tipo: number;
    tipoNombre: string;
    mascotaID: string;
    nombreMascota: string;
    servicioID: number;
    servicio: string;
    fecha: string;
    estadoID: number;
    estado: string;
    modificadoManualmente: boolean;
    usuario: string;
}

export type EstadoEditar = {
    estadoID: int
}

export type EstadosPendientesCitas = {
    fecha: string,
    estado: string,
}