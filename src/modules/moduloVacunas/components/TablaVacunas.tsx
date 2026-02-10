import { memo } from 'react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { AlertCircle, CheckCircle, Trash2, Eye } from 'lucide-react';
import type { VacunaResponse } from '../types/vacunas';

interface TablaVacunasProps {
  vacunas: VacunaResponse[];
  loading: boolean;
  onEliminar?: (vacunaID: string) => void;
  onVerDetalle?: (vacuna: VacunaResponse) => void;
  mostrarMascota?: boolean;
}

const TablaVacunas = memo(
  ({ vacunas, loading, onEliminar, onVerDetalle, mostrarMascota = true }: TablaVacunasProps) => {
    const formatearFecha = (fecha: string) => {
      try {
        return format(new Date(fecha), 'dd/MM/yyyy', { locale: es });
      } catch {
        return fecha;
      }
    };

    const getEstadoVacuna = (vacuna: VacunaResponse) => {
      if (vacuna.estaVencida) {
        return (
          <span className="badge badge-error gap-1">
            <AlertCircle className="w-3 h-3" />
            Vencida
          </span>
        );
      }

      if (vacuna.diasParaVencer <= 7 && vacuna.diasParaVencer > 0) {
        return (
          <span className="badge badge-warning gap-1">
            <AlertCircle className="w-3 h-3" />
            Por vencer ({vacuna.diasParaVencer}d)
          </span>
        );
      }

      return (
        <span className="badge badge-success gap-1">
          <CheckCircle className="w-3 h-3" />
          Vigente
        </span>
      );
    };

    if (loading) {
      return (
        <div className="flex justify-center items-center py-8">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      );
    }

    if (vacunas.length === 0) {
      return (
        <div className="text-center py-8 text-gray-500">
          <AlertCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>No hay vacunas registradas</p>
        </div>
      );
    }

    return (
      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              {mostrarMascota && <th>Mascota</th>}
              <th>Tipo de Vacuna</th>
              <th>Fecha Aplicación</th>
              <th>Próxima Dosis</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {vacunas.map((vacuna) => (
              <tr key={vacuna.vacunaMascotaID}>
                {mostrarMascota && (
                  <td className="font-medium">{vacuna.nombreMascota || 'Sin nombre'}</td>
                )}
                <td>{vacuna.tipoVacunaNombre}</td>
                <td>{formatearFecha(vacuna.fechaAplicacion)}</td>
                <td>{formatearFecha(vacuna.proximaAplicacion)}</td>
                <td>{getEstadoVacuna(vacuna)}</td>
                <td>
                  <div className="flex gap-2">
                    {onVerDetalle && (
                      <button
                        className="btn btn-sm btn-ghost"
                        onClick={() => onVerDetalle(vacuna)}
                        title="Ver detalle"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    )}
                    {onEliminar && (
                      <button
                        className="btn btn-sm btn-ghost text-error"
                        onClick={() => onEliminar(vacuna.vacunaMascotaID)}
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
);

TablaVacunas.displayName = 'TablaVacunas';

export default TablaVacunas;
