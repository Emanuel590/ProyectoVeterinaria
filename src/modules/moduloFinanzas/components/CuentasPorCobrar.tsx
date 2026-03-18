import { memo, useMemo } from "react";
import { useFetch } from "../../../global/hooks/useFetch";
import type { ProveedorResponse } from "../types/proveedorInfo";

const CuentasPorCobrar = memo(() => {
  const { data, loading, error } = useFetch<ProveedorResponse[]>("Proveedor");

  const proveedoresConMonto = useMemo(() => {
    const arr = data ?? [];
    return arr.map((p) => ({
      ...p,
      monto: (Number(p.precio ?? 0) * Number(p.cantidad ?? 0)) || 0,
    }));
  }, [data]);

  if (loading) return <p className="text-sm text-gray-600">Cargando proveedores...</p>;
  if (error) return <p className="text-sm text-red-600">No se pudieron cargar los proveedores.</p>;

  return (
    <div className="overflow-x-auto">
      <p className="text-xs text-gray-500 mb-2">
        Proveedores cargados: <b>{proveedoresConMonto.length}</b>
      </p>

      <table className="w-full">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Producto</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Precio</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cantidad</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Número</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha Compra</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha Pago</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Pagado</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {proveedoresConMonto.length === 0 ? (
            <tr>
              <td className="px-4 py-3 text-sm text-gray-600" colSpan={9}>
                No hay proveedores registrados.
              </td>
            </tr>
          ) : (
            proveedoresConMonto.map((p) => (
              <tr key={p.proveedorID} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm font-medium text-gray-900">{p.producto ?? "-"}</td>
                <td className="px-4 py-3 text-sm text-gray-700">₡{Number(p.precio ?? 0).toLocaleString()}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{Number(p.cantidad ?? 0)}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{p.numero ?? "-"}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{p.email ?? "-"}</td>
                <td className="px-4 py-3 text-sm text-gray-600">
                  {p.fechaCompra ? new Date(p.fechaCompra).toLocaleDateString("es-CR") : "-"}
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">
                  {p.fechaPago ? new Date(p.fechaPago).toLocaleDateString("es-CR") : "-"}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  ₡{Number(p.pagado ?? 0).toLocaleString("es-CR")}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">{p.estado ?? "-"}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
});

CuentasPorCobrar.displayName = "CuentasPorCobrar";
export default CuentasPorCobrar;