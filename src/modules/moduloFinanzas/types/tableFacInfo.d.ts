export type Facturas = {
    fecha : DateTime,
    monto : decimal,
    detalle : string,
}

export type FacturasRequest = Facturas & {
    userID : string,
    estadoID : number,
}

export type FacturasResponse = Facturas & {
    facturaID : string,
    usuario : string,
    estado : string,

}
export type EstadoEditarFac = {
    estadoID : int
}
