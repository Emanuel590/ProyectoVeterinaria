import { memo, useState } from "react";
import Button from "../../../global/components/Button";
import Modal from "../../../global/components/Modal";
import { FormField } from "../../../global/components/FormFields";
import { Plus, Minus } from "lucide-react";

// FIN-008: Caja Chica y FIN-009: Proyección de Flujo
const OtrasGestiones = memo(() => {
  const [saldoCaja, setSaldoCaja] = useState(4150);
  const [isModalAperturaOpen, setIsModalAperturaOpen] = useState(false);
  const [isModalEgresoOpen, setIsModalEgresoOpen] = useState(false);
  const [montoApertura, setMontoApertura] = useState("");
  const [conceptoEgreso, setConceptoEgreso] = useState("");
  const [montoEgreso, setMontoEgreso] = useState("");

  const handleGuardarApertura = () => {
    if (!montoApertura) return;
    setSaldoCaja((prev) => prev + parseFloat(montoApertura));
    setMontoApertura("");
    setIsModalAperturaOpen(false);
  };

  const handleGuardarEgreso = () => {
    if (!conceptoEgreso || !montoEgreso) return;
    setSaldoCaja((prev) => prev - parseFloat(montoEgreso));
    setConceptoEgreso("");
    setMontoEgreso("");
    setIsModalEgresoOpen(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* FIN-008: Movimientos de Caja Chica */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-sm font-medium text-gray-700">Caja Chica</h4>
          <div className="flex gap-2">
            <Button
              onClick={() => setIsModalAperturaOpen(true)}
              variant="success"
              size="sm"
              iconLeft={<Plus size={14} />}
            >
              Apertura
            </Button>
            <Button
              onClick={() => setIsModalEgresoOpen(true)}
              variant="danger"
              size="sm"
              iconLeft={<Minus size={14} />}
            >
              Egreso
            </Button>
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
        <h4 className="text-sm font-medium text-gray-700 mb-4">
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

      {/* Modal Apertura de Caja */}
      <Modal
        isOpen={isModalAperturaOpen}
        onClose={() => setIsModalAperturaOpen(false)}
        title="Registrar Apertura de Caja"
        size="md"
      >
        <div className="space-y-4">
          <FormField
            label="Monto de Apertura (₡)"
            type="number"
            step="100"
            value={montoApertura}
            onChange={(e) => setMontoApertura(e.target.value)}
            placeholder="Ej: 5000"
            required
          />
          <div className="flex gap-2">
            <Button
              onClick={() => setIsModalAperturaOpen(false)}
              variant="ghost"
              fullWidth
            >
              Cancelar
            </Button>
            <Button onClick={handleGuardarApertura} fullWidth>
              Guardar
            </Button>
          </div>
        </div>
      </Modal>

      {/* Modal Egreso de Caja */}
      <Modal
        isOpen={isModalEgresoOpen}
        onClose={() => setIsModalEgresoOpen(false)}
        title="Registrar Egreso de Caja"
        size="md"
      >
        <div className="space-y-4">
          <FormField
            label="Concepto del Gasto"
            value={conceptoEgreso}
            onChange={(e) => setConceptoEgreso(e.target.value)}
            placeholder="Ej: Suministros de oficina"
            required
          />
          <FormField
            label="Monto (₡)"
            type="number"
            step="50"
            value={montoEgreso}
            onChange={(e) => setMontoEgreso(e.target.value)}
            placeholder="Ej: 500"
            required
          />
          <div className="flex gap-2">
            <Button
              onClick={() => setIsModalEgresoOpen(false)}
              variant="ghost"
              fullWidth
            >
              Cancelar
            </Button>
            <Button onClick={handleGuardarEgreso} variant="danger" fullWidth>
              Registrar Egreso
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
});

OtrasGestiones.displayName = "OtrasGestiones";

export default OtrasGestiones;
