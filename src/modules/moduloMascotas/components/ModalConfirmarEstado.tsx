import { memo } from "react";
import { AlertTriangle, X } from "lucide-react";

const ModalConfirmarEstado = memo(
  ({
    mascota,
    accion,
  }: {
    mascota: any | null;
    accion: "Activar" | "Inactivar" | null;
  }) => (
    <>
      <input
        type="checkbox"
        id="modal-confirmar-estado"
        className="modal-toggle"
      />
      <div className="modal" role="dialog">
        <div className="modal-box max-w-md">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-[#263238]">
              Confirmar {accion}
            </h3>
            <label htmlFor="modal-confirmar-estado" className="cursor-pointer">
              <X className="w-5 h-5" />
            </label>
          </div>
          <div className="flex items-start gap-3 text-red-700 bg-red-50 p-3 rounded border border-red-200">
            <AlertTriangle className="w-5 h-5 mt-0.5" />
            <p>
              ¿Seguro que deseas {accion?.toLowerCase()} la ficha de{" "}
              <strong>{mascota?.nombre}</strong>?
              {accion === "Inactivar" &&
                " Si tiene citas activas, deberás cancelarlas o reagendarlas antes."}
            </p>
          </div>
          <div className="modal-action">
            <button type="button" className="btn btn-error">
              Confirmar
            </button>
            <label htmlFor="modal-confirmar-estado" className="btn">
              Cancelar
            </label>
          </div>
        </div>
      </div>
    </>
  )
);

ModalConfirmarEstado.displayName = "ModalConfirmarEstado";
export default ModalConfirmarEstado;
