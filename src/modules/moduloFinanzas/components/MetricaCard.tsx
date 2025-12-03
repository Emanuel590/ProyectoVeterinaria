import { memo } from "react";
import type { MetricaFinanciera } from "../types/finanzas";

const MetricaCard = memo(({ metrica }: { metrica: MetricaFinanciera }) => (
  <div
    className={`bg-${metrica.color}-50 border border-${metrica.color}-200 rounded-lg p-4`}
  >
    <div className="flex items-center justify-between mb-2">
      <span className="text-3xl">{metrica.icono}</span>
      <span
        className={`text-xs px-2 py-1 rounded-full ${
          metrica.cambio >= 0
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
        }`}
      >
        {metrica.cambio >= 0 ? "+" : ""}
        {metrica.cambio}%
      </span>
    </div>
    <p className="text-sm text-gray-600 mb-1">{metrica.titulo}</p>
    <p className="text-2xl font-bold text-gray-900">
      ₡{metrica.valor.toLocaleString()}
    </p>
  </div>
));
MetricaCard.displayName = "MetricaCard";

export default MetricaCard;
