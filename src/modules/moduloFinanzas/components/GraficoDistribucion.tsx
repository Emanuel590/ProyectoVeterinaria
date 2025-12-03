import { memo } from "react";

// FIN-005: Gráficos adicionales - Distribución de Egresos
const GraficoDistribucion = memo(() => {
  const categorias = [
    { nombre: "Sueldos", porcentaje: 42, color: "bg-purple-500" },
    { nombre: "Insumos", porcentaje: 28, color: "bg-blue-500" },
    { nombre: "Servicios", porcentaje: 15, color: "bg-yellow-500" },
    { nombre: "Alquiler", porcentaje: 10, color: "bg-red-500" },
    { nombre: "Otros", porcentaje: 5, color: "bg-gray-500" },
  ];

  return (
    <div className="space-y-3">
      {categorias.map((cat) => (
        <div key={cat.nombre}>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-700 font-medium">{cat.nombre}</span>
            <span className="text-gray-600">{cat.porcentaje}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className={`${cat.color} h-3 rounded-full transition-all`}
              style={{ width: `${cat.porcentaje}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
});
GraficoDistribucion.displayName = "GraficoDistribucion";

export default GraficoDistribucion;
