import { memo } from "react";
import type { HistorialClinico } from "../types/mascota";

const ModalDetalleHistorial = memo(
  ({ historial }: { historial: HistorialClinico | null }) => (
    <div>
      <input
        type="checkbox"
        id="modal-detalle-historial"
        className="modal-toggle"
      />
      <div className="modal modal-bottom sm:modal-middle">
        <div className="modal-box">
          <h3 className="text-lg font-bold text-[#263238]">
            Detalle de Historial Clínico
          </h3>
          <label
            htmlFor="modal-detalle-historial"
            className="btn btn-sm btn-circle absolute right-2 top-2"
          >
            ✕
          </label>
          {historial && (
            <div className="py-4 space-y-3">
              <div>
                <p className="text-sm font-semibold text-gray-500">Tipo</p>
                <p className="text-base text-[#263238]">{historial.tipo}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-500">Fecha</p>
                <p className="text-base text-[#263238]">{historial.fecha}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-500">
                  Diagnóstico
                </p>
                <p className="text-base text-[#263238]">
                  {historial.diagnostico}
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-500">
                  Veterinario
                </p>
                <p className="text-base text-[#263238]">
                  {historial.veterinario}
                </p>
              </div>
            </div>
          )}
          <div className="modal-action">
            <label htmlFor="modal-detalle-historial" className="btn">
              Cerrar
            </label>
          </div>
        </div>
      </div>
    </div>
  )
);

ModalDetalleHistorial.displayName = "ModalDetalleHistorial";

export default ModalDetalleHistorial;
