export type Empleado = {
    diasLibres: number,
    diasConTurno: number
}

export interface EmpleadosRequest extends Empleado {
    userID: string,
    estadoID: number
}

export interface EmpleadosResponse extends Empleado {
    empleadoID: string,
    nombre: string,
    correo: string,
    telefono: string,
    estado: string
}

public class UserIDResponse {
    userID: string
}