import { memo } from 'react';
import { Calendar, CalendarClock, Syringe, Dog, Shield, AlertCircle, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import type { VacunaResponse } from '../types/vacunas';

interface ModalDetalleVacunaProps {
  vacuna: VacunaResponse | null;
  onClose?: () => void;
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

  const getEstadoIcono = () => {
    if (vacuna.estaVencida) return <AlertCircle className="text-red-600 mt-1" size={20} />;
    if (vacuna.diasParaVencer <= 7 && vacuna.diasParaVencer > 0)
      return <Shield className="text-orange-600 mt-1" size={20} />;
    return <CheckCircle className="text-green-600 mt-1" size={20} />;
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
      <div className="modal modal-bottom sm:modal-middle">
        <div className="modal-box max-w-3xl">
          <h3 className="text-2xl font-bold text-[#263238] mb-4">
            Detalle de Vacuna
          </h3>
          <label
            htmlFor="modal-detalle-vacuna"
            onClick={onClose}
            className="btn btn-sm btn-circle absolute right-2 top-2"
          >
            ✕
          </label>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {/* Columna Izquierda */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Dog className="text-blue-600 mt-1" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Mascota</p>
                  <p className="font-semibold">{vacuna.nombreMascota || 'Sin nombre'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Syringe className="text-purple-600 mt-1" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Tipo de Vacuna</p>
                  <p className="font-semibold">{vacuna.tipoVacunaNombre}</p>
                </div>
              </div>
            </div>

            {/* Columna Derecha */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Calendar className="text-blue-600 mt-1" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Fecha de Aplicación</p>
                  <p className="font-semibold">{formatearFecha(vacuna.fechaAplicacion)}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CalendarClock className="text-green-600 mt-1" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Próxima Dosis</p>
                  <p className="font-semibold">{formatearFecha(vacuna.proximaAplicacion)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Estado */}
          <div className="mt-6">
            <div className="flex items-start gap-3">
              {getEstadoIcono()}
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-2">Estado de la Vacuna</p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <span className={`badge ${getEstadoClase()} badge-lg`}>
                    {getEstadoTexto()}
                  </span>
                  {vacuna.estaVencida && (
                    <p className="text-sm text-gray-700 mt-2">
                      ⚠️ Esta vacuna está vencida. Se recomienda agendar una cita.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Acciones */}
          <div className="modal-action">
            <label htmlFor="modal-detalle-vacuna" onClick={onClose} className="btn btn-ghost">
              Cerrar
            </label>
          </div>
        </div>
      </div>
    </>
  );
});

ModalDetalleVacuna.displayName = 'ModalDetalleVacuna';

export default ModalDetalleVacuna;
