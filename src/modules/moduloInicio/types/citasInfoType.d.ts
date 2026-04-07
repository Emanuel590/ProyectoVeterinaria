export type Citas = {
    tipo : string,
    mascotaID : string,
    fecha : string,
}

export interface CitasResponse extends Citas {
    citaID : string,
    usuario : string,
    servicio : string,
    estado : string,
}
