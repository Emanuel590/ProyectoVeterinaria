import { memo } from "react";

// FIN-006: Búsqueda de Facturas - Vista de demostración
const BusquedaFacturas = memo(() => {
  const facturas = [
    {
      id: "F-001",
      cliente: "Juan Pérez",
      fecha: "2025-12-03",
      total: 15000,
      items: 3,
    },
    {
      id: "F-002",
      cliente: "María González",
      fecha: "2025-12-02",
      total: 8500,
      items: 2,
    },
    {
      id: "F-003",
      cliente: "Carlos Ramírez",
      fecha: "2025-12-01",
      total: 12000,
      items: 4,
    },
  ];

  return (
    <div className="space-y-3">
      {facturas.map((f) => (
        <div
          key={f.id}
          className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors"
        >
          <div className="flex justify-between items-start">
            <div>
              <span className="font-semibold text-gray-900">{f.id}</span>
              <p className="text-sm text-gray-600 mt-1">Cliente: {f.cliente}</p>
              <p className="text-xs text-gray-500">
                Fecha: {new Date(f.fecha).toLocaleDateString("es-ES")} •{" "}
                {f.items} items
              </p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-blue-600">
                ₡{f.total.toLocaleString()}
              </p>
              <button
                className="text-xs text-blue-600 hover:underline mt-1"
                disabled
              >
                Ver detalle
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
});
BusquedaFacturas.displayName = "BusquedaFacturas";

export default BusquedaFacturas;
