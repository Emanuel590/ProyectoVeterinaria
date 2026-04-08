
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
    tipo: string,
    nombreMascota: string,
    servicio: string,
    estado: string,
}

export type EstadoEditar = {
    estadoID : int
}

export type EstadosPendientesCitas = {
    fecha: string,
    estado: string,
}