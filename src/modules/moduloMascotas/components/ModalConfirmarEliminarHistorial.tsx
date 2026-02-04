import { AlertTriangle, X } from "lucide-react";
import type { HistorialClinico } from "../types/mascota";

interface Props {
  historial: HistorialClinico | null;
  onConfirmar: () => void;
}

const ModalConfirmarEliminarHistorial = ({ historial, onConfirmar }: Props) => {
  const cerrarModal = () => {
    const checkbox = document.getElementById("modal-confirmar-eliminar-historial") as HTMLInputElement;
    if (checkbox) checkbox.checked = false;
  };

  if (!historial) return null;

  return (
    <>
      <input type="checkbox" id="modal-confirmar-eliminar-historial" className="modal-toggle" />
      <div className="modal" role="dialog">
        <div className="modal-box">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg text-error flex items-center gap-2">
              <AlertTriangle size={24} />
              Confirmar Eliminación
            </h3>
            <button
              onClick={cerrarModal}
              className="btn btn-sm btn-circle btn-ghost"
              type="button"
            >
              <X size={20} />
            </button>
          </div>

          <div className="py-4">
            <div className="alert alert-warning mb-4">
              <AlertTriangle size={20} />
              <span>Esta acción no se puede deshacer</span>
            </div>

            <p className="text-base mb-2">
              ¿Está seguro que desea eliminar este registro del historial clínico?
            </p>

            <div className="bg-base-200 p-4 rounded-lg mt-4 space-y-2">
              <p><strong>Tipo:</strong> {historial.tipo}</p>
              <p><strong>Fecha:</strong> {historial.fecha}</p>
              <p><strong>Diagnóstico:</strong> {historial.diagnostico}</p>
            </div>

            <div className="flex items-start gap-2 mt-4 text-sm text-error">
              <AlertTriangle size={16} className="flex-shrink-0 mt-0.5" />
              <span>Al eliminar este registro, se perderá toda la información asociada permanentemente.</span>
            </div>
          </div>

          <div className="modal-action">
            <button
              onClick={cerrarModal}
              className="btn btn-ghost"
              type="button"
            >
              Cancelar
            </button>
            <button
              onClick={() => {
                onConfirmar();
                cerrarModal();
              }}
              className="btn btn-error"
              type="button"
            >
              Sí, Eliminar
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ModalConfirmarEliminarHistorial;