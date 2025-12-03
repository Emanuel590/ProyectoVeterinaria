export type ClienteInfo = {
    id: number;
    nombre: string;
    apellido: string;
    correo: string;
    telefono: string;
    fechaDeNacimiento: Date;
    contrasena: string;
    estado: string;
}

export interface CitaInfoExtraMascota extends ClienteInfo  {
    CantidadMascotas: number;    
}