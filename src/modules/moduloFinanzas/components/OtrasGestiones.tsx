import { memo, useState } from "react";
import { Plus, Minus } from "lucide-react";

// FIN-008: Caja Chica y FIN-009: Proyección de Flujo
const OtrasGestiones = memo(() => {
  const [saldoCaja, setSaldoCaja] = useState(4150);

  const handleApertura = () => {
    const monto = prompt("Monto de Apertura:");
    if (monto) {
      setSaldoCaja((prev) => prev + parseFloat(monto));
      alert(`Apertura registrada: ₡${monto}`);
    }
  };

  const handleEgreso = () => {
    const concepto = prompt("Concepto del gasto:");
    const monto = prompt("Monto:");
    if (concepto && monto) {
      setSaldoCaja((prev) => prev - parseFloat(monto));
      alert(`Egreso registrado: ${concepto} -₡${monto}`);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* FIN-008: Movimientos de Caja Chica */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <h4 className="text-sm font-medium text-gray-700">Caja Chica</h4>
          <div className="flex gap-1">
            <button
              onClick={handleApertura}
              className="btn btn-xs btn-success gap-1"
            >
              <Plus size={12} /> Apertura
            </button>
            <button
              onClick={handleEgreso}
              className="btn btn-xs btn-error gap-1"
            >
              <Minus size={12} /> Egreso
            </button>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between p-2 bg-green-50 rounded">
            <span className="text-sm text-gray-700">Apertura de Caja</span>
            <span className="text-sm font-semibold text-green-600">
              +₡5,000
            </span>
          </div>
          <div className="flex justify-between p-2 bg-red-50 rounded">
            <span className="text-sm text-gray-700">Café para oficina</span>
            <span className="text-sm font-semibold text-red-600">-₡850</span>
          </div>
          <div className="flex justify-between p-2 bg-blue-50 rounded">
            <span className="text-sm text-gray-700 font-medium">
              Saldo Actual
            </span>
            <span className="text-sm font-bold text-blue-600">
              ₡{saldoCaja.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* FIN-009: Proyección de Flujo de Caja */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-2">
          Proyección 3 Meses
        </h4>
        <div className="space-y-2">
          <div className="p-2 border-l-4 border-green-500 bg-green-50 rounded">
            <p className="text-xs text-gray-600">Enero 2026</p>
            <p className="text-sm font-semibold text-green-700">
              Liquidez estimada: ₡185,000
            </p>
          </div>
          <div className="p-2 border-l-4 border-blue-500 bg-blue-50 rounded">
            <p className="text-xs text-gray-600">Febrero 2026</p>
            <p className="text-sm font-semibold text-blue-700">
              Liquidez estimada: ₡198,000
            </p>
          </div>
          <div className="p-2 border-l-4 border-yellow-500 bg-yellow-50 rounded">
            <p className="text-xs text-gray-600">Marzo 2026</p>
            <p className="text-sm font-semibold text-yellow-700">
              ⚠️ Riesgo: Deuda vence
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});
OtrasGestiones.displayName = "OtrasGestiones";

export default OtrasGestiones;
