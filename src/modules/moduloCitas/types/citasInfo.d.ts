
export type Citas = {
    nMascotas: number,
    fecha: string,
}

export type CitasRequest = Citas & {
    userID: string,
    tipo: number,
    servicioID: number,
    estadoID: number,
}

export type CitasResponse = Citas & {
    citaID: string,
    usuario: string,
    tipo: string,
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