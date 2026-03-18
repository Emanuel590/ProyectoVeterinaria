import { useMemo, useState } from "react";
import TablaTransacciones from "./TablaTransacciones";
import type { Transaccion } from "../Finanzas";

type Props = {
  idModal: string;
  transacciones: Transaccion[];
};

const formatoMoneda = (valor: number) =>
  new Intl.NumberFormat("es-CR", {
    style: "currency",
    currency: "CRC",
    maximumFractionDigits: 2,
  }).format(valor);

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

const toMonthValue = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
};

const ModalReporteMensual = ({ idModal, transacciones = [] }: Props) => {
  const hoy = useMemo(() => new Date(), []);
  const minDate = useMemo(
    () => new Date(hoy.getFullYear(), hoy.getMonth() - 3, 1),
    [hoy]
  );
  const maxDate = useMemo(
    () => new Date(hoy.getFullYear(), hoy.getMonth(), 1),
    [hoy]
  );

  const [mesSeleccionado, setMesSeleccionado] = useState(toMonthValue(maxDate));

  const reporte = useMemo(() => {
    const [yearStr, monthStr] = mesSeleccionado.split("-");
    const year = Number(yearStr);
    const monthIndex = Number(monthStr) - 1;

    const transaccionesDelMes = transacciones.filter((t) => {
      const fecha = parseFechaLocal(t.fecha);
      if (isNaN(fecha.getTime())) return false;

      return (
        fecha.getFullYear() === year &&
        fecha.getMonth() === monthIndex
      );
    });

    const ingresosTotales = transaccionesDelMes
      .filter((t) => t.tipo === "Ingreso")
      .reduce((acc, t) => acc + Number(t.monto || 0), 0);

    const egresosTotales = transaccionesDelMes
      .filter((t) => t.tipo === "Egreso")
      .reduce((acc, t) => acc + Number(t.monto || 0), 0);

    const utilidadNeta = ingresosTotales - egresosTotales;

    const fechaMes = new Date(year, monthIndex, 1);

    return {
      mes: fechaMes.toLocaleDateString("es-CR", {
        month: "long",
        year: "numeric",
      }),
      ingresosTotales,
      egresosTotales,
      utilidadNeta,
      transaccionesDelMes,
    };
  }, [mesSeleccionado, transacciones]);

  return (
    <dialog id={idModal} className="modal">
      <div className="modal-box max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-4">
          <div>
            <h3 className="font-bold text-2xl mb-2">Reporte del mes</h3>
            <p className="text-gray-500">
              Resumen financiero de <strong>{reporte.mes}</strong>
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">
              Seleccionar mes
            </label>
            <input
              type="month"
              className="input input-bordered"
              value={mesSeleccionado}
              min={toMonthValue(minDate)}
              max={toMonthValue(maxDate)}
              onChange={(e) => setMesSeleccionado(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-green-100 rounded-xl p-4 shadow">
            <p className="font-semibold text-green-800">Ingresos Totales</p>
            <p className="text-2xl font-bold text-green-700">
              {formatoMoneda(reporte.ingresosTotales)}
            </p>
          </div>

          <div className="bg-red-100 rounded-xl p-4 shadow">
            <p className="font-semibold text-red-800">Egresos Totales</p>
            <p className="text-2xl font-bold text-red-700">
              {formatoMoneda(reporte.egresosTotales)}
            </p>
          </div>

          <div className="bg-blue-100 rounded-xl p-4 shadow">
            <p className="font-semibold text-blue-800">Utilidad Neta</p>
            <p className="text-2xl font-bold text-blue-700">
              {formatoMoneda(reporte.utilidadNeta)}
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-xl font-semibold mb-3">
            Transacciones del mes
          </h4>

          <TablaTransacciones transacciones={reporte.transaccionesDelMes} />
        </div>

        <div className="modal-action">
          <form method="dialog">
            <button className="btn">Cerrar</button>
          </form>
        </div>
      </div>
    </dialog>
  );
};

export default ModalReporteMensual;