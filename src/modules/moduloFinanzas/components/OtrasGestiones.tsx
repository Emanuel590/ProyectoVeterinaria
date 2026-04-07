import { memo, useMemo, useState } from "react";
import Button from "../../../global/components/Button";
import Modal from "../../../global/components/Modal";
import { FormField } from "../../../global/components/FormFields";
import { Plus, Minus } from "lucide-react";
import type { Transaccion } from "../types/finanzas";

type Props = {
  transacciones: Transaccion[];
};

const parseFechaLocal = (valor: string) => {
  if (!valor) return new Date("invalid");

  const limpio = valor.trim();

  if (/^\d{4}-\d{2}-\d{2}$/.test(limpio)) {
    const [year, month, day] = limpio.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  if (/^\d{4}-\d{2}-\d{2}T/.test(limpio)) {
    const soloFecha = limpio.slice(0, 10);
    const [year, month, day] = soloFecha.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  return new Date(limpio);
};

const OtrasGestiones = memo(({ transacciones }: Props) => {
  const [isModalAperturaOpen, setIsModalAperturaOpen] = useState(false);
  const [isModalEgresoOpen, setIsModalEgresoOpen] = useState(false);
  const [montoApertura, setMontoApertura] = useState("");
  const [conceptoEgreso, setConceptoEgreso] = useState("");
  const [montoEgreso, setMontoEgreso] = useState("");

  // Movimientos manuales agregados desde los modales
  const [movimientosManuales, setMovimientosManuales] = useState<Transaccion[]>([]);

  // Unimos las transacciones reales con las manuales
  const todasLasTransacciones = useMemo(() => {
    return [...transacciones, ...movimientosManuales].sort(
      (a, b) =>
        parseFechaLocal(b.fecha).getTime() - parseFechaLocal(a.fecha).getTime()
    );
  }, [transacciones, movimientosManuales]);

  const resumenCaja = useMemo(() => {
    const hoy = new Date();
    const inicioMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
    const finMes = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0, 23, 59, 59, 999);

    let ingresosPeriodo = 0;
    let gastosPeriodo = 0;
    let saldoActual = 0;

    const netoPorMes = new Map<string, number>();

    for (const t of todasLasTransacciones) {
      const fecha = parseFechaLocal(t.fecha);
      if (isNaN(fecha.getTime())) continue;

      const monto = Math.abs(Number(t.monto) || 0);
      const firmado = t.tipo === "Ingreso" ? monto : -monto;

      saldoActual += firmado;

      if (fecha >= inicioMes && fecha <= finMes) {
        if (t.tipo === "Ingreso") ingresosPeriodo += monto;
        else gastosPeriodo += monto;
      }

      const key = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, "0")}`;
      netoPorMes.set(key, (netoPorMes.get(key) ?? 0) + firmado);
    }

    const historicoOrdenado = Array.from(netoPorMes.entries()).sort((a, b) =>
      a[0].localeCompare(b[0])
    );

    const ultimosNetos = historicoOrdenado.slice(-6).map(([, neto]) => neto);
    const promedioMensual =
      ultimosNetos.length > 0
        ? ultimosNetos.reduce((acc, n) => acc + n, 0) / ultimosNetos.length
        : 0;

    const proyeccion = Array.from({ length: 3 }, (_, i) => {
      const fechaProy = new Date(hoy.getFullYear(), hoy.getMonth() + i + 1, 1);

      return {
        label: fechaProy.toLocaleDateString("es-CR", {
          month: "long",
          year: "numeric",
        }),
        liquidez: saldoActual + promedioMensual * (i + 1),
      };
    });

    return {
      ingresosPeriodo,
      gastosPeriodo,
      saldoActual,
      proyeccion,
    };
  }, [todasLasTransacciones]);

  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div>
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-sm font-medium text-gray-700">Flujo de caja</h4>
          <div className="flex gap-2">
           
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between p-2 bg-green-50 rounded">
            <span className="text-sm text-gray-700">Ingresos del mes</span>
            <span className="text-sm font-semibold text-green-600">
              +₡{Math.round(resumenCaja.ingresosPeriodo).toLocaleString("es-CR")}
            </span>
          </div>

          <div className="flex justify-between p-2 bg-red-50 rounded">
            <span className="text-sm text-gray-700">Gastos del mes</span>
            <span className="text-sm font-semibold text-red-600">
              -₡{Math.round(resumenCaja.gastosPeriodo).toLocaleString("es-CR")}
            </span>
          </div>

          <div className="flex justify-between p-2 bg-blue-50 rounded">
            <span className="text-sm text-gray-700 font-medium">Saldo Actual</span>
            <span className="text-sm font-bold text-blue-600">
              ₡{Math.round(resumenCaja.saldoActual).toLocaleString("es-CR")}
            </span>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-4">Proyección 3 Meses</h4>
        <div className="space-y-2">
          {resumenCaja.proyeccion.map((m) => (
            <div
              key={m.label}
              className="p-2 border-l-4 border-blue-500 bg-blue-50 rounded"
            >
              <p className="text-xs text-gray-600">{m.label}</p>
              <p className="text-sm font-semibold text-blue-700">
                Liquidez estimada: ₡{Math.round(m.liquidez).toLocaleString("es-CR")}
              </p>
            </div>
          ))}
        </div>
      </div>

     

    
    </div>
  );
});

OtrasGestiones.displayName = "OtrasGestiones";
export default OtrasGestiones;