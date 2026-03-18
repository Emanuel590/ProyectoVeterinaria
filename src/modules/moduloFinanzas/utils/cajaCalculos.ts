// utils/cajaCalculos.ts
export type CajaResumen = {
  aperturaCaja: number;      // ingresos del mes actual (o periodo) usado como "apertura"
  ingresosPeriodo: number;
  gastosPeriodo: number;
  saldoActual: number;
  proyeccion: Array<{ label: string; liquidez: number }>;
};

function safeNumber(x: unknown): number {
  const n = typeof x === "number" ? x : Number(x);
  return Number.isFinite(n) ? n : 0;
}

function parseDate(x: any): Date | null {
  if (!x) return null;
  const d = x instanceof Date ? x : new Date(x);
  return isNaN(d.getTime()) ? null : d;
}

function yyyymm(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}

function monthLabelES(d: Date): string {
  return d.toLocaleDateString("es-CR", { month: "long", year: "numeric" });
}

export function calcularCajaYProyeccion(
  facturas: Array<{ fecha: any; monto: any }>,
  opts?: { mesesHistoricos?: number; aperturaManual?: number }
): CajaResumen {
  const mesesHistoricos = opts?.mesesHistoricos ?? 6;
  const aperturaManual = opts?.aperturaManual ?? 0;

  const hoy = new Date();
  const inicioMesActual = new Date(hoy.getFullYear(), hoy.getMonth(), 1);

  // 1) Separar ingresos vs gastos sin mutar:
  //    regla: monto >= 0 => ingreso, monto < 0 => gasto
  let ingresosPeriodo = 0;
  let gastosPeriodo = 0;

  for (const f of facturas ?? []) {
    const fecha = parseDate((f as any)?.fecha);
    if (!fecha) continue;

    // periodo: mes actual (puedes cambiarlo a "últimos 30 días" si querés)
    if (fecha < inicioMesActual) continue;

    const monto = safeNumber((f as any)?.monto);
    if (monto >= 0) ingresosPeriodo += monto;
    else gastosPeriodo += Math.abs(monto);
  }

  // Apertura (puede ser manual + ingresos del periodo si querés)
  const aperturaCaja = aperturaManual + ingresosPeriodo;
  const saldoActual = aperturaCaja - gastosPeriodo;

  // 2) Promedios históricos (últimos N meses) para proyección:
  //    agrupamos por yyyy-mm
  const mapIngresos = new Map<string, number>();
  const mapGastos = new Map<string, number>();

  for (const f of facturas ?? []) {
    const fecha = parseDate((f as any)?.fecha);
    if (!fecha) continue;

    const key = yyyymm(fecha);
    const monto = safeNumber((f as any)?.monto);

    if (monto >= 0) mapIngresos.set(key, (mapIngresos.get(key) ?? 0) + monto);
    else mapGastos.set(key, (mapGastos.get(key) ?? 0) + Math.abs(monto));
  }

  // tomar últimos N meses con data (ordenados)
  const meses = Array.from(new Set([...mapIngresos.keys(), ...mapGastos.keys()]))
    .sort()
    .slice(-mesesHistoricos);

  const avgIngresos =
    meses.length === 0 ? 0 : meses.reduce((acc, k) => acc + (mapIngresos.get(k) ?? 0), 0) / meses.length;

  const avgGastos =
    meses.length === 0 ? 0 : meses.reduce((acc, k) => acc + (mapGastos.get(k) ?? 0), 0) / meses.length;

  // 3) Proyección 3 meses (liquidez estimada = saldoActual + i*(avgIngresos-avgGastos))
  const proyeccion: CajaResumen["proyeccion"] = [];
  let saldoProy = saldoActual;

  for (let i = 1; i <= 3; i++) {
    const d = new Date(hoy.getFullYear(), hoy.getMonth() + i, 1);
    saldoProy += (avgIngresos - avgGastos);
    proyeccion.push({ label: monthLabelES(d), liquidez: saldoProy });
  }

  return {
    aperturaCaja,
    ingresosPeriodo,
    gastosPeriodo,
    saldoActual,
    proyeccion,
  };
}