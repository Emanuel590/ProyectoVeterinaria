// Horario de atención de la clínica: fuente única para todo el front.
// Si cambia, se cambia aquí y en la función dbo.fnEnHorarioClinica de la base de datos.
//   Lunes a viernes: 8:00 – 12:00 y 2:00 – 5:00 p.m.
//   Sábados:         8:00 – 12:00
//   Domingos:        cerrado

/** Bloques de atención por día de la semana (0 = domingo). Horas en formato [inicio, fin). */
const BLOQUES: Record<number, Array<[number, number]>> = {
  1: [[8, 12], [14, 17]],
  2: [[8, 12], [14, 17]],
  3: [[8, 12], [14, 17]],
  4: [[8, 12], [14, 17]],
  5: [[8, 12], [14, 17]],
  6: [[8, 12]],
};

/** Cada cuántos minutos se ofrece un horario de cita. */
export const MINUTOS_ENTRE_CITAS = 30;

/** Texto completo, para avisos y mensajes. */
export const HORARIO_TEXTO =
  "Lunes a viernes de 8:00 a.m. a 12:00 m.d. y de 2:00 p.m. a 5:00 p.m. · Sábados de 8:00 a.m. a 12:00 m.d. · Domingos cerrado";

/** Texto corto, para etiquetas junto a los horarios. */
export const HORARIO_CORTO = "L-V 8:00–12:00 y 2:00–5:00 p.m. · Sáb 8:00–12:00";

/** Para mostrar en dos líneas (por ejemplo, en el inicio). */
export const HORARIO_LINEAS = [
  "Lunes a viernes · 8:00 a.m. – 12:00 m.d. y 2:00 – 5:00 p.m.",
  "Sábados · 8:00 a.m. – 12:00 m.d.",
];

/** Día de la semana de una fecha "YYYY-MM-DD" (sin desfase por zona horaria). */
const diaDeLaSemana = (fecha: string): number => {
  const [a, m, d] = fecha.slice(0, 10).split("-").map(Number);
  return new Date(a, m - 1, d).getDay();
};

/** Horas en que puede empezar una cita ese día ("HH:MM"). Vacío si la clínica no atiende. */
export const horasDelDia = (fecha: string): string[] => {
  if (!fecha || fecha.length < 10) return [];
  const horas: string[] = [];
  for (const [inicio, fin] of BLOQUES[diaDeLaSemana(fecha)] ?? []) {
    for (let min = inicio * 60; min < fin * 60; min += MINUTOS_ENTRE_CITAS) {
      horas.push(`${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`);
    }
  }
  return horas;
};

/** ¿Se puede empezar una cita en esta fecha y hora? Acepta "YYYY-MM-DDTHH:MM". */
export const estaEnHorario = (fechaHora: string): boolean =>
  horasDelDia(fechaHora.slice(0, 10)).includes(fechaHora.slice(11, 16));
