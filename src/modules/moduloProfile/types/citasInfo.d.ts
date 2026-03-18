export type CitasInfo = {
    id: number;
    nombreCliente: string;
    TipoMascota: string;
    CantidadMascotas: number;
    descripcionCita: string;
    FechaCita: Date;
    EstadoCita: string;
}


export type EditarTelefono = {
    telefono : number;
}

export type EditarCorreo = {
    correo : string;
}

export type EditarContrasena = {
    nuevaContrasena : string;
    contrasenaHASH : string;
}

