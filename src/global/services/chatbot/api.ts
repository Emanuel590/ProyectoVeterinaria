import { RateLimitError } from "./types";
import type { ServicioVet, CitaPendiente, MascotaBot, EspecieBot, MensajeLLM } from "./types";

const API_URL = import.meta.env.VITE_API_URL as string;

export const vetApi = {
  async obtenerServicios(): Promise<ServicioVet[]> {
    try {
      const res = await fetch(`${API_URL}/Servicios/activos`);
      return res.ok ? res.json() : [];
    } catch { return []; }
  },

  async obtenerCitasPendientes(): Promise<CitaPendiente[]> {
    try {
      const res = await fetch(`${API_URL}/Citas/CitasPendientes`);
      return res.ok ? res.json() : [];
    } catch { return []; }
  },

  async obtenerMascotasUsuario(userID: string): Promise<MascotaBot[]> {
    try {
      const res = await fetch(`${API_URL}/Mascotas/usuario/${userID}`);
      if (!res.ok) return [];
      const data = await res.json();
      return Array.isArray(data) ? data : [];
    } catch { return []; }
  },

  async obtenerEspecies(): Promise<EspecieBot[]> {
    try {
      const res = await fetch(`${API_URL}/Especies`);
      return res.ok ? res.json() : [];
    } catch { return []; }
  },

  async crearCita(datos: {
    userID: string; servicioID: number; fecha: string;
    mascotaID: string; tipo: number; estadoID: number;
  }): Promise<boolean> {
    try {
      const res = await fetch(`${API_URL}/Citas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });
      return res.ok;
    } catch { return false; }
  },

  async registrarPreguntaBot(datos: {
    userID?: string; pregunta: string; respondida: boolean;
  }): Promise<void> {
    try {
      await fetch(`${API_URL}/BotAnalytics`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });
    } catch { /* analytics no interrumpe el bot */ }
  },

  async registrarMascotaRapida(
    userID: string, nombre: string, especieID: number,
  ): Promise<MascotaBot | null> {
    try {
      let razaID = 1;
      try {
        const razasRes = await fetch(`${API_URL}/Mascotas/razas?especieID=${especieID}`);
        if (razasRes.ok) {
          const razas = (await razasRes.json()) as { razaID: number }[];
          if (razas.length > 0) razaID = razas[0].razaID;
        }
      } catch { /* fallback razaID=1 */ }

      const res = await fetch(`${API_URL}/Mascotas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userID, nombre, razaID, edad: 0, estadoID: 1 }),
      });
      return res.ok ? res.json() : null;
    } catch { return null; }
  },
};

export async function callChat(historial: MensajeLLM[], systemPrompt: string): Promise<string> {
  const res = await fetch(`${API_URL}/Chat/mensaje`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: historial, systemPrompt }),
  });

  if (res.status === 429) {
    const data = await res.json();
    throw new RateLimitError(data.mensaje, data.links ?? []);
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { error?: string })?.error ?? `HTTP ${res.status}`);
  }

  const data = await res.json();
  const texto = (data as { texto?: string })?.texto;
  if (!texto) throw new Error("Respuesta vacía del servicio de IA");
  return texto;
}
