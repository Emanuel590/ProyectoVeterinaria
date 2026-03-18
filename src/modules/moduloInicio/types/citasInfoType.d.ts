export type Citas = {
    tipo : string,
    nMascotas : number,
    fecha : string,
}

export interface CitasResponse extends Citas {
    citaID : string,
    usuario : string,
    servicio : string,
    estado : string,
}
