import { memo } from "react";
import type { Vacuna } from "../types/mascota";

const ModalDetalleVacuna = memo(({ vacuna }: { vacuna: Vacuna | null }) => (
  <div>
    <input type="checkbox" id="modal-detalle-vacuna" className="modal-toggle" />
    <div className="modal modal-bottom sm:modal-middle">
      <div className="modal-box">
        <h3 className="text-lg font-bold text-[#263238]">Detalle de Vacuna</h3>
        <label
          htmlFor="modal-detalle-vacuna"
          className="btn btn-sm btn-circle absolute right-2 top-2"
        >
          ✕
        </label>
        {vacuna && (
          <div className="py-4 space-y-3">
            <div>
              <p className="text-sm font-semibold text-gray-500">
                Tipo de Vacuna
              </p>
              <p className="text-base text-[#263238]">{vacuna.tipoVacuna}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500">
                Fecha de Aplicación
              </p>
              <p className="text-base text-[#263238]">
                {vacuna.fechaAplicacion}
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500">
                Próxima Dosis
              </p>
              <p className="text-base text-[#263238]">{vacuna.proximaDosis}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500">Veterinario</p>
              <p className="text-base text-[#263238]">{vacuna.veterinario}</p>
            </div>
          </div>
        )}
        <div className="modal-action">
          <label htmlFor="modal-detalle-vacuna" className="btn">
            Cerrar
          </label>
        </div>
      </div>
    </div>
  </div>
));

ModalDetalleVacuna.displayName = "ModalDetalleVacuna";

export default ModalDetalleVacuna;
