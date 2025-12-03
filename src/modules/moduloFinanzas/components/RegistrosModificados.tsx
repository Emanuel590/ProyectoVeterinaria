import { memo } from "react";

// FIN-007: Anulación y Corrección de Registros
const RegistrosModificados = memo(() => {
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

  return (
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
        </div>
      ))}
    </div>
  );
});
RegistrosModificados.displayName = "RegistrosModificados";

export default RegistrosModificados;
