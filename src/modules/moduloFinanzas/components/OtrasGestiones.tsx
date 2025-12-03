import { memo } from "react";

// FIN-008: Caja Chica y FIN-009: Proyección de Flujo
const OtrasGestiones = memo(() => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
    {/* FIN-008: Movimientos de Caja Chica */}
    <div>
      <h4 className="text-sm font-medium text-gray-700 mb-2">Caja Chica</h4>
      <div className="space-y-2">
        <div className="flex justify-between p-2 bg-green-50 rounded">
          <span className="text-sm text-gray-700">Apertura de Caja</span>
          <span className="text-sm font-semibold text-green-600">+₡5,000</span>
        </div>
        <div className="flex justify-between p-2 bg-red-50 rounded">
          <span className="text-sm text-gray-700">Café para oficina</span>
          <span className="text-sm font-semibold text-red-600">-₡850</span>
        </div>
        <div className="flex justify-between p-2 bg-blue-50 rounded">
          <span className="text-sm text-gray-700 font-medium">Saldo Final</span>
          <span className="text-sm font-bold text-blue-600">₡4,150</span>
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
));
OtrasGestiones.displayName = "OtrasGestiones";

export default OtrasGestiones;
