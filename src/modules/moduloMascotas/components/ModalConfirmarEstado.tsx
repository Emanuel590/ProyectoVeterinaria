import { memo, useState } from "react";
import { AlertTriangle, X } from "lucide-react";

const ModalConfirmarEstado = memo(
  ({
    mascota,
    accion,
  }: {
    mascota: any | null;
    accion: "Activar" | "Inactivar" | null;
  }) => {
    const [fechaFallecimiento, setFechaFallecimiento] = useState("");
    const [causa, setCausa] = useState("");

    const handleConfirmar = () => {
      if (!mascota) return;

      if (accion === "Inactivar" && causa) {
        // MASE-003: Marcar como fallecida
        alert(
          `Mascota "${mascota.nombre}" marcada como Fallecida.\nFecha: ${fechaFallecimiento}\nCausa: ${causa}\n\nEl historial clínico se preservará para referencia.`
        );
      } else {
        alert(
          `Mascota "${mascota.nombre}" ${
            accion === "Activar" ? "reactivada" : "inactivada"
          } exitosamente.`
        );
      }

      // Cerrar modal
      const modal = document.getElementById(
        "modal-confirmar-estado"
      ) as HTMLInputElement;
      if (modal) modal.checked = false;
    };

    return (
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
              <label
                htmlFor="modal-confirmar-estado"
                className="cursor-pointer"
              >
                <X className="w-5 h-5" />
              </label>
            </div>

            <div className="flex items-start gap-3 text-red-700 bg-red-50 p-3 rounded border border-red-200 mb-4">
              <AlertTriangle className="w-5 h-5 mt-0.5" />
              <p>
                ¿Seguro que deseas {accion?.toLowerCase()} la ficha de{" "}
                <strong>{mascota?.nombre}</strong>?
                {accion === "Inactivar" &&
                  " Si tiene citas activas, deberás cancelarlas o reagendarlas antes."}
              </p>
            </div>

            {/* MASE-003: Campos para marcar como fallecida */}
            {accion === "Inactivar" && (
              <div className="space-y-3 mb-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">
                      ¿Marcar como fallecida? (Opcional)
                    </span>
                  </label>
                  <input
                    type="date"
                    className="input input-bordered input-sm"
                    value={fechaFallecimiento}
                    onChange={(e) => setFechaFallecimiento(e.target.value)}
                    placeholder="Fecha de fallecimiento"
                  />
                </div>
                {fechaFallecimiento && (
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Causa</span>
                    </label>
                    <textarea
                      className="textarea textarea-bordered"
                      rows={2}
                      value={causa}
                      onChange={(e) => setCausa(e.target.value)}
                      placeholder="Ingrese la causa del fallecimiento..."
                    />
                  </div>
                )}
              </div>
            )}

            <div className="modal-action">
              <button
                type="button"
                className="btn btn-error"
                onClick={handleConfirmar}
              >
                Confirmar
              </button>
              <label htmlFor="modal-confirmar-estado" className="btn">
                Cancelar
              </label>
            </div>
          </div>
        </div>
      </>
    );
  }
);

ModalConfirmarEstado.displayName = "ModalConfirmarEstado";
export default ModalConfirmarEstado;
