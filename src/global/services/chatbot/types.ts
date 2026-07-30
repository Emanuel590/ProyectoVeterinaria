export interface OpcionBoton {
  id: string;
  texto: string;
  valor: string;
  icono?: string;
  url?: string;
}

export interface MensajeLLM {
  role: "user" | "assistant";
  content: string;
}

export interface ServicioVet {
  servicioID: number;
  nombre: string;
  estadoID: number;
  estadoNombre?: string;
}

export interface CitaPendiente {
  fecha: string;
  estado: string;
}

export interface SlotDisponible {
  fechaISO: string;
  horaLabel: string;
  fechaLabel: string;
}

export interface EspecieBot {
  especieID: number;
  nombre: string;
  estado?: string;
}

export interface MascotaBot {
  mascotaID: string;
  nombre: string;
  especieID?: number;
  nombreEspecie?: string;
  nombreEspece?: string;
}

export interface BotParsed {
  texto: string;
  botones: OpcionBoton[];
  noRespondida: boolean;
  mostrarMascotas: boolean;  // [MOSTRAR_MASCOTAS] → frontend inyecta los botones
  accionCrearCita?: {
    userID: string;
    servicioID: number;
    fechaISO: string;
    tipo: number;
    mascotaID: string;
  };
  accionRegistrarMascota?: {
    nombre: string;
    especieID: number;
  };
}

export interface RateLimitLink {
  tipo: string;
  url: string;
  texto: string;
}

export class RateLimitError extends Error {
  readonly links: RateLimitLink[];
  constructor(mensaje: string, links: RateLimitLink[]) {
    super(mensaje);
    this.name = "RateLimitError";
    this.links = links;
  }
}
