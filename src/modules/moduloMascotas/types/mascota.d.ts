export interface Mascota {
  id: string;
  nombre: string;
  especie: string;
  especieID: number;
  raza: string;
  razaID: number;
  edad: number;
  clienteId: string;
  clienteNombre: string;
  estado: "Activa" | "Inactiva" | "Fallecida";
  estadoID: number;
  fechaRegistro: string;
}

export interface HistorialClinico {
  id: string;
  mascotaId: string;
  fecha: string;
  tipo: "Consulta" | "Tratamiento" | "Vacuna";
  diagnostico: string;
  veterinario: string;
  peso?: number;
  temperatura?: number;
  observaciones?: string;
  archivos?: string[];
}

export interface Vacuna {
  id: string;
  mascotaId: string;
  tipoVacuna: string;
  fechaAplicacion: string;
  proximaDosis: string;
  veterinario: string;
}

export interface MetricaMascota {
  titulo: string;
  valor: number;
  cambio: number;
  icono: any;
  color: string;
}


export interface MascotaID {
  mascotaID: string;
  userID: string;
  nombreCliente: string;
  nombre: string;
  razaID: number;
  nombreRaza: string;
  especieID: number;
  nombreEspecie: string;
  edad: number;
  fechaRegistro: string;
  estadoID: number;
  estado: string;
}
