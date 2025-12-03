import { memo } from "react";

// FIN-004: Cuentas por Cobrar - Vista estática de listado
const CuentasPorCobrar = memo(() => {
  const cuentasPendientes = [
    {
      cliente: "Juan Pérez",
      mascota: "Max",
      monto: 15000,
      fechaVencimiento: "2025-12-10",
      diasMora: 0,
      estado: "Pendiente",
    },
    {
      cliente: "María González",
      mascota: "Luna",
      monto: 8500,
      fechaVencimiento: "2025-12-05",
      diasMora: 0,
      estado: "Pendiente",
    },
    {
      cliente: "Carlos Ramírez",
      mascota: "Rocky",
      monto: 12000,
      fechaVencimiento: "2025-11-15",
      diasMora: 18,
      estado: "En Mora",
    },
    {
      cliente: "Ana López",
      mascota: "Bella",
      monto: 9500,
      fechaVencimiento: "2025-12-20",
      diasMora: 0,
      estado: "Pendiente",
    },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Cliente
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Mascota
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Monto
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Vencimiento
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Estado
            </th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {cuentasPendientes.map((c, i) => (
            <tr key={i} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-sm font-medium text-gray-900">
                {c.cliente}
              </td>
              <td className="px-4 py-3 text-sm text-gray-600">{c.mascota}</td>
              <td className="px-4 py-3 text-sm font-semibold text-blue-600">
                ₡{c.monto.toLocaleString()}
              </td>
              <td className="px-4 py-3 text-sm text-gray-600">
                {new Date(c.fechaVencimiento).toLocaleDateString("es-ES")}
              </td>
              <td className="px-4 py-3 text-sm">
                <span
                  className={`px-2 py-1 rounded text-xs font-medium ${
                    c.estado === "En Mora"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {c.estado} {c.diasMora > 0 && `(${c.diasMora}d)`}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});
CuentasPorCobrar.displayName = "CuentasPorCobrar";

export default CuentasPorCobrar;
