import { memo } from "react";

// FIN-010: Ingresos por Empleado
const IngresosEmpleado = memo(() => {
  const empleados = [
    {
      id: 1,
      nombre: "Dr. Carlos Méndez",
      ingresos: 125000,
      servicios: 8,
      rank: 1,
    },
    { id: 2, nombre: "Dra. Ana López", ingresos: 98000, servicios: 6, rank: 2 },
    { id: 3, nombre: "Dr. Juan Pérez", ingresos: 87500, servicios: 7, rank: 3 },
  ];

  const categorias = [
    { nombre: "Consultas", monto: 45000, color: "blue" },
    { nombre: "Cirugías", monto: 180000, color: "green" },
    { nombre: "Vacunación", monto: 28500, color: "purple" },
  ];

  return (
    <>
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-700 mb-2">
          Ranking de Productividad
        </h4>
        <div className="space-y-2">
          {empleados.map((emp) => (
            <div
              key={emp.id}
              className="flex items-center justify-between p-2 bg-gray-50 rounded"
            >
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 flex items-center justify-center bg-blue-600 text-white text-xs font-bold rounded-full">
                  {emp.rank}
                </span>
                <span className="text-sm font-medium text-gray-900">
                  {emp.nombre}
                </span>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-green-600">
                  ₡{emp.ingresos.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">
                  {emp.servicios} servicios
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-2">
          Ingresos por Categoría de Servicio
        </h4>
        <div className="space-y-2">
          {categorias.map((cat) => (
            <div key={cat.nombre} className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full bg-${cat.color}-500`} />
              <span className="text-sm text-gray-700 flex-1">{cat.nombre}</span>
              <span className="text-sm font-semibold text-gray-900">
                ₡{cat.monto.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
});
IngresosEmpleado.displayName = "IngresosEmpleado";

export default IngresosEmpleado;
