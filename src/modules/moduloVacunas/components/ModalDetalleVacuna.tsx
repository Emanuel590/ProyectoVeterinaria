import { memo } from 'react';
import { X } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import type { VacunaResponse } from '../types/vacunas';

interface ModalDetalleVacunaProps {
  vacuna: VacunaResponse | null;
  onClose: () => void;
}

const ModalDetalleVacuna = memo(({ vacuna, onClose }: ModalDetalleVacunaProps) => {
  if (!vacuna) return null;

  const formatearFecha = (fecha: string) => {
    try {
      return format(new Date(fecha), "dd 'de' MMMM 'de' yyyy", { locale: es });
    } catch {
      return fecha;
    }
  };

  const getEstadoClase = () => {
    if (vacuna.estaVencida) return 'badge-error';
    if (vacuna.diasParaVencer <= 7 && vacuna.diasParaVencer > 0) return 'badge-warning';
    return 'badge-success';
  };

  const getEstadoTexto = () => {
    if (vacuna.estaVencida) return `Vencida hace ${Math.abs(vacuna.diasParaVencer)} días`;
    if (vacuna.diasParaVencer <= 7 && vacuna.diasParaVencer > 0)
      return `Por vencer en ${vacuna.diasParaVencer} días`;
    return `Vigente - Vence en ${vacuna.diasParaVencer} días`;
  };

  return (
    <>
      <input
        type="checkbox"
        id="modal-detalle-vacuna"
        className="modal-toggle"
        checked={!!vacuna}
        readOnly
      />
      <div className="modal" role="dialog">
        <div className="modal-box max-w-lg">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-[#263238]">Detalle de Vacuna</h3>
            <button onClick={onClose} className="cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Mascota */}
            <div>
              <label className="text-sm font-semibold text-gray-600">Mascota</label>
              <p className="text-base">{vacuna.nombreMascota || 'Sin nombre'}</p>
            </div>

            {/* Tipo de Vacuna */}
            <div>
              <label className="text-sm font-semibold text-gray-600">Tipo de Vacuna</label>
              <p className="text-base">{vacuna.tipoVacuna}</p>
            </div>

            {/* Fecha de Aplicación */}
            <div>
              <label className="text-sm font-semibold text-gray-600">Fecha de Aplicación</label>
              <p className="text-base">{formatearFecha(vacuna.fechaAplicacion)}</p>
            </div>

            {/* Próxima Dosis */}
            <div>
              <label className="text-sm font-semibold text-gray-600">Próxima Dosis</label>
              <p className="text-base">{formatearFecha(vacuna.fechaProximaDosis)}</p>
            </div>

            {/* Estado */}
            <div>
              <label className="text-sm font-semibold text-gray-600">Estado</label>
              <div className="mt-1">
                <span className={`badge ${getEstadoClase()} badge-lg`}>{getEstadoTexto()}</span>
              </div>
            </div>

            {/* Alerta si está vencida */}
            {vacuna.estaVencida && (
              <div className="alert alert-warning">
                <span>⚠️ Esta vacuna está vencida. Se recomienda agendar una cita.</span>
              </div>
            )}
          </div>

          <div className="modal-action">
            <button onClick={onClose} className="btn">
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </>
  );
});

ModalDetalleVacuna.displayName = 'ModalDetalleVacuna';

export default ModalDetalleVacuna;
