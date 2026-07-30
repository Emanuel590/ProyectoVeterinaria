import type { CitaPendiente, SlotDisponible } from "./types";

const DIAS_ES: Record<string, string> = {
  Monday: "Lunes", Tuesday: "Martes", Wednesday: "Miércoles",
  Thursday: "Jueves", Friday: "Viernes", Saturday: "Sábado", Sunday: "Domingo",
};

const MESES_ES = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

const _feriadosCR = new Set<string>();
const _añosCargados = new Set<number>();

export async function cargarFeriadosCR(año: number): Promise<void> {
  if (_añosCargados.has(año)) return;
  try {
    const res = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${año}/CR`);
    if (!res.ok) return;
    const data = (await res.json()) as { date: string }[];
    data.forEach((f) => _feriadosCR.add(f.date));
    _añosCargados.add(año);
  } catch { /* fallo silencioso */ }
}

export function esFeriado(fecha: Date): boolean {
  const str = fecha.toLocaleDateString("en-CA", { timeZone: "America/Costa_Rica" });
  return _feriadosCR.has(str);
}

export function obtenerFechaCR(): Date {
  return new Date(new Date().toLocaleString("en-US", { timeZone: "America/Costa_Rica" }));
}

export function calcularSlots(pendientes: CitaPendiente[], cantidad = 8): SlotDisponible[] {
  const ahora = new Date();
  const ahoraCR = obtenerFechaCR();
  const ocupados = new Set(
    pendientes.filter((c) => c.estado !== "Cancelada").map((c) => c.fecha.slice(0, 16))
  );
  const slots: SlotDisponible[] = [];

  for (let dia = 0; dia < 21 && slots.length < cantidad; dia++) {
    const fechaCheck = new Date(ahora);
    fechaCheck.setDate(fechaCheck.getDate() + dia);

    const fechaStr = fechaCheck.toLocaleDateString("en-CA", { timeZone: "America/Costa_Rica" });
    const dowEN = fechaCheck.toLocaleDateString("en-US", { timeZone: "America/Costa_Rica", weekday: "long" });

    if (dowEN === "Sunday" || esFeriado(fechaCheck)) continue;

    const isSaturday = dowEN === "Saturday";
    const finH = isSaturday ? 13 : 17;
    const [, month, day] = fechaStr.split("-");

    for (let h = 8; h < finH; h++) {
      for (const m of [0, 30]) {
        if (dia === 0) {
          const slotCR = new Date(ahoraCR);
          slotCR.setHours(h, m, 0, 0);
          if (slotCR <= ahoraCR) continue;
        }
        const hStr = String(h).padStart(2, "0");
        const mStr = String(m).padStart(2, "0");
        const slotISO = `${fechaStr}T${hStr}:${mStr}`;
        if (ocupados.has(slotISO)) continue;
        const mesNombre = MESES_ES[parseInt(month) - 1];
        const fechaLabel = `${DIAS_ES[dowEN]} ${parseInt(day)} de ${mesNombre} a las ${hStr}:${mStr}`;
        slots.push({ fechaISO: slotISO, horaLabel: `${hStr}:${mStr}`, fechaLabel });
        if (slots.length >= cantidad) break;
      }
      if (slots.length >= cantidad) break;
    }
  }
  return slots;
}
