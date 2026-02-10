import { memo } from 'react';
import { AlertTriangle } from 'lucide-react';
import type { VacunaResponse } from '../types/vacunas';

interface AlertaVacunasVencidasProps {
  vacunas: VacunaResponse[];
  className?: string;
}

const AlertaVacunasVencidas = memo(({ vacunas, className = '' }: AlertaVacunasVencidasProps) => {
  const vacunasVencidas = vacunas.filter((v) => v.estaVencida);
  const vacunasPorVencer = vacunas.filter((v) => !v.estaVencida && v.diasParaVencer <= 7);

  if (vacunasVencidas.length === 0 && vacunasPorVencer.length === 0) {
    return null;
  }

  return (
    <div className={`space-y-2 ${className}`}>
      {/* Vacunas vencidas */}
      {vacunasVencidas.length > 0 && (
        <div className="alert alert-error shadow-lg">
          <div>
            <AlertTriangle className="w-5 h-5" />
            <div>
              <h3 className="font-bold">Vacunas Vencidas</h3>
              <div className="text-xs">
                {vacunasVencidas.map((v) => (
                  <div key={v.vacunaMascotaID}>
                    • {v.tipoVacunaNombre} - Vencida hace {Math.abs(v.diasParaVencer)} días
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Vacunas por vencer */}
      {vacunasPorVencer.length > 0 && (
        <div className="alert alert-warning shadow-lg">
          <div>
            <AlertTriangle className="w-5 h-5" />
            <div>
              <h3 className="font-bold">Vacunas Próximas a Vencer</h3>
              <div className="text-xs">
                {vacunasPorVencer.map((v) => (
                  <div key={v.vacunaMascotaID}>
                    • {v.tipoVacunaNombre} - Vence en {v.diasParaVencer} días
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

AlertaVacunasVencidas.displayName = 'AlertaVacunasVencidas';

export default AlertaVacunasVencidas;
