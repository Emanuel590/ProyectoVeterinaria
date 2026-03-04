
export type Citas = {
    tipo: string,
    nMascotas: number,
    fecha: string,
}

export type CitasRequest = Citas & {
    userID: string,
    servicioID: number,
    estadoID: number,
}

export type CitasResponse = Citas & {
    citaID: string,
    usuario: string,
    servicio: string,
    estado: string,
}

export type EstadoEditar = {
    estadoID : int
}