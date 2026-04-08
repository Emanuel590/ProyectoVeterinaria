export type TipoDocumento =
    | "Consentimiento Informado"
    | "Resultado de Laboratorio"
    | "Radiografía (RX)"
    | "Otro";

export interface ExpedienteDocumento {
    documentoID: string;
    mascotaID: string;
    nombreMascota: string;
    tipoDocumento: TipoDocumento;
    descripcion?: string;
    archivo: string;
    fechaSubida: string;
    subidoPor?: string;
    nombreEmpleado?: string;
    estadoID: number;
}

export interface NuevoDocumentoRequest {
    mascotaID: string;
    tipoDocumento: string;
    descripcion?: string;
    archivo: string;
    subidoPor?: string;
    estadoID?: number;
}