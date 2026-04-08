export type Razas = {
    nombre: string
}


export interface RazasRequest extends Razas {
    especieID: number
    estadoID: number

}

export interface RazasResponse extends Razas {
    razaID: number
    especieNombre: string

    estadoNombre: string

}

export type RazasEditar = {
    nombre : string;
    especieID: number;
};

export type EditarEstado = {
    estadoID: number;
};