import { memo } from "react";
import { datosGrafico } from "../utils/mockData";

const GraficoSimple = memo(() => {
  const maxValor = Math.max(...datosGrafico.ingresos, ...datosGrafico.egresos);
  return (
    <>
      <div className="flex items-end justify-between gap-4 h-48">
        {datosGrafico.labels.map((mes, i) => (
          <div key={mes} className="flex-1 flex flex-col items-center gap-2">
            <div className="w-full flex gap-1 items-end justify-center h-40">
              <div
                className="w-1/2 bg-green-500 rounded-t transition-all hover:opacity-80"
                style={{
                  height: `${(datosGrafico.ingresos[i] / maxValor) * 100}%`,
                }}
                title={`Ingresos: ₡${datosGrafico.ingresos[
                  i
                ].toLocaleString()}`}
              />
              <div
                className="w-1/2 bg-red-500 rounded-t transition-all hover:opacity-80"
                style={{
                  height: `${(datosGrafico.egresos[i] / maxValor) * 100}%`,
                }}
                title={`Egresos: ₡${datosGrafico.egresos[i].toLocaleString()}`}
              />
            </div>
            <span className="text-xs text-gray-600">{mes}</span>
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded" />
          <span className="text-sm text-gray-600">Ingresos</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded" />
          <span className="text-sm text-gray-600">Egresos</span>
        </div>
      </div>
    </>
  );
});
GraficoSimple.displayName = "GraficoSimple";

export default GraficoSimple;
