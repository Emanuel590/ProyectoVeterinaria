import { memo } from 'react';
import { X } from 'lucide-react';

interface ModalConfirmarEliminarProps {
  vacunaID: string | null;
  nombreVacuna?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const ModalConfirmarEliminar = memo(
  ({ vacunaID, nombreVacuna, onConfirm, onCancel }: ModalConfirmarEliminarProps) => {
    if (!vacunaID) return null;

    return (
      <>
        <input
          type="checkbox"
          id="modal-confirmar-eliminar-vacuna"
          className="modal-toggle"
          checked={!!vacunaID}
          readOnly
        />
        <div className="modal" role="dialog">
          <div className="modal-box">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-[#263238]">Confirmar Eliminación</h3>
              <button onClick={onCancel} className="cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="py-4">
              ¿Está seguro que desea eliminar el registro de vacuna
              {nombreVacuna && <strong> "{nombreVacuna}"</strong>}?
            </p>
            <p className="text-sm text-gray-500">Esta acción no se puede deshacer.</p>

            <div className="modal-action">
              <button onClick={onConfirm} className="btn btn-error">
                Eliminar
              </button>
              <button onClick={onCancel} className="btn">
                Cancelar
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }
);

ModalConfirmarEliminar.displayName = 'ModalConfirmarEliminar';

export default ModalConfirmarEliminar;
