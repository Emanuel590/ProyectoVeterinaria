import { memo, useState } from "react";
import Button from "../../../global/components/Button";
import Modal from "../../../global/components/Modal";
import { FormField } from "../../../global/components/FormFields";
import { XCircle, Edit } from "lucide-react";

// FIN-007: Anulación y Corrección de Registros
const RegistrosModificados = memo(() => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRegistro, setSelectedRegistro] = useState<string | null>(null);
  const [accion, setAccion] = useState<"anular" | "corregir" | null>(null);
  const [nuevoMonto, setNuevoMonto] = useState("");

  const registrosModificados = [
    {
      id: "TRX-045",
      tipo: "Anulado",
      concepto: "Consulta - Error de monto",
      estado: "Anulado",
      monto: "15,000",
      fecha: "15/12/2025",
    },
    {
      id: "TRX-052",
      tipo: "Corregido",
      concepto: "Compra Insumos",
      estadoAnterior: "₡48,000",
      montoActual: "45,000",
      fecha: "18/12/2025",
    },
    {
      id: "TRX-033",
      tipo: "Anulado",
      concepto: "Egreso duplicado",
      estado: "Anulado",
      monto: "12,500",
      fecha: "10/12/2025",
    },
  ];

  const handleAnular = (id: string) => {
    setSelectedRegistro(id);
    setAccion("anular");
    setIsModalOpen(true);
  };

  const handleCorregir = (id: string) => {
    setSelectedRegistro(id);
    setAccion("corregir");
    setNuevoMonto("");
    setIsModalOpen(true);
  };

  const handleConfirmar = () => {
    if (accion === "anular") {
      alert(`Registro ${selectedRegistro} anulado. Historial preservado.`);
    } else if (accion === "corregir" && nuevoMonto) {
      alert(`Registro ${selectedRegistro} corregido a ₡${nuevoMonto}`);
    }
    setIsModalOpen(false);
    setSelectedRegistro(null);
    setAccion(null);
    setNuevoMonto("");
  };

  return (
    <>
      <div className="space-y-2">
        {registrosModificados.map((reg) => (
          <div
            key={reg.id}
            className={`p-3 rounded border-l-4 ${
              reg.tipo === "Anulado"
                ? "border-red-500 bg-red-50"
                : "border-yellow-500 bg-yellow-50"
            }`}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {reg.concepto}
                </p>
                <p className="text-xs text-gray-600">
                  {reg.id} - {reg.fecha}
                </p>
              </div>
              <span
                className={`px-2 py-1 text-xs font-semibold rounded ${
                  reg.tipo === "Anulado"
                    ? "bg-red-200 text-red-800"
                    : "bg-yellow-200 text-yellow-800"
                }`}
              >
                {reg.tipo}
              </span>
            </div>
            {reg.tipo === "Corregido" && (
              <p className="text-xs text-gray-700 mt-1">
                <span className="line-through text-red-600">
                  {reg.estadoAnterior}
                </span>{" "}
                →{" "}
                <span className="text-green-600 font-semibold">
                  ₡{reg.montoActual}
                </span>
              </p>
            )}
            <div className="flex gap-2 mt-2">
              <Button
                onClick={() => handleAnular(reg.id)}
                variant="danger"
                size="sm"
                iconLeft={<XCircle size={14} />}
              >
                Anular
              </Button>
              <Button
                onClick={() => handleCorregir(reg.id)}
                variant="warning"
                size="sm"
                iconLeft={<Edit size={14} />}
              >
                Corregir
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal de Confirmación */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={accion === "anular" ? "Anular Registro" : "Corregir Registro"}
        size="md"
      >
        {accion === "anular" ? (
          <div className="space-y-4">
            <p className="text-gray-700">
              ¿Está seguro de anular el registro{" "}
              <strong>{selectedRegistro}</strong>? El historial se preservará
              para referencia.
            </p>
            <div className="flex gap-2">
              <Button
                onClick={() => setIsModalOpen(false)}
                variant="ghost"
                fullWidth
              >
                Cancelar
              </Button>
              <Button onClick={handleConfirmar} variant="danger" fullWidth>
                Confirmar Anulación
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <FormField
              label="Nuevo Monto (₡)"
              type="number"
              step="100"
              value={nuevoMonto}
              onChange={(e) => setNuevoMonto(e.target.value)}
              placeholder="Ingrese el monto correcto"
              required
            />
            <div className="flex gap-2">
              <Button
                onClick={() => setIsModalOpen(false)}
                variant="ghost"
                fullWidth
              >
                Cancelar
              </Button>
              <Button
                onClick={handleConfirmar}
                disabled={!nuevoMonto}
                fullWidth
              >
                Confirmar Corrección
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
});

RegistrosModificados.displayName = "RegistrosModificados";

export default RegistrosModificados;
