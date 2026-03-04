export type Cliente = 
{
    nombre : string, 
    correo : string,
    fecha : string,
    telefono : number,
}

export interface ClienteRequest extends Cliente  
{
    contrasenaHASH : string, 
    primerApellido : string,
    segundoApellido : string,
    estadoID : number
}

export interface ClienteResponse extends Cliente  
{
    userID : string,
    estado : string,
    estadoID : number,
    primerApellido : string,
    segundoApellido : string,
    nombreCompleto : string,
}

export interface ClienteEditAdmin extends Cliente  
{
    primerApellido : string,
    segundoApellido : string,
}


export interface ClienteEditEstado {
    EstadoID : number
}

export interface infoExtra {
    mascotaID : string
    nombreMascota : string
}

