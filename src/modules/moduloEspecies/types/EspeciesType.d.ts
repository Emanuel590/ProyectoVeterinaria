export type Especies = {
    nombre : string 
}

export interface EspeciesResponse extends Especies
{
    especieID : number
    estado : string
}

export interface EspeciesRequest extends Especies
{
    estadoID : number
}

export type EspeciesEstado = {
    estadoID : number
}