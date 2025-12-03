import { memo } from "react";
import { X } from "lucide-react";

const ModalVacunas = memo(() => (
  <>
    <input type="checkbox" id="modal-vacunas" className="modal-toggle" />
    <div className="modal" role="dialog">
      <div className="modal-box max-w-2xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-[#263238]">
            Registro de Vacunas
          </h3>
          <label htmlFor="modal-vacunas" className="cursor-pointer">
            <X className="w-5 h-5" />
          </label>
        </div>
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="label">
                <span className="label-text">Mascota</span>
              </label>
              <select
                className="select select-bordered w-full"
                aria-label="Mascota"
              >
                <option>Max - Perro</option>
                <option>Luna - Gato</option>
                <option>Rocky - Perro</option>
              </select>
            </div>
            <div>
              <label className="label">
                <span className="label-text">Tipo de Vacuna</span>
              </label>
              <select
                className="select select-bordered w-full"
                aria-label="Tipo de vacuna"
              >
                <option>Antirrábica</option>
                <option>Parvovirus</option>
                <option>Moquillo</option>
                <option>Triple Felina</option>
                <option>Otra</option>
              </select>
            </div>
            <div>
              <label className="label">
                <span className="label-text">Fecha de Aplicación</span>
              </label>
              <input
                type="date"
                className="input input-bordered w-full"
                aria-label="Fecha de aplicación"
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text">Próxima Dosis</span>
              </label>
              <input
                type="date"
                className="input input-bordered w-full"
                aria-label="Próxima dosis"
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text">Veterinario</span>
              </label>
              <input
                type="text"
                className="input input-bordered w-full"
                placeholder="Dr. Villalobos"
              />
            </div>
            <div className="col-span-2">
              <label className="label">
                <span className="label-text">Observaciones</span>
              </label>
              <textarea
                className="textarea textarea-bordered w-full"
                rows={3}
                placeholder="Notas adicionales sobre la vacunación..."
              />
            </div>
          </div>
          <div className="modal-action">
            <button type="button" className="btn btn-primary">
              Registrar Vacuna
            </button>
            <label htmlFor="modal-vacunas" className="btn">
              Cancelar
            </label>
          </div>
        </form>
      </div>
    </div>
  </>
));

ModalVacunas.displayName = "ModalVacunas";

export default ModalVacunas;
