import { memo } from "react";
import { X } from "lucide-react";

const ModalHistorialClinico = memo(() => (
  <>
    <input
      type="checkbox"
      id="modal-historial-clinico"
      className="modal-toggle"
    />
    <div className="modal" role="dialog">
      <div className="modal-box max-w-3xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-[#263238]">
            Historial Clínico
          </h3>
          <label htmlFor="modal-historial-clinico" className="cursor-pointer">
            <X className="w-5 h-5" />
          </label>
        </div>
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="label">
                <span className="label-text">Seleccionar Mascota</span>
              </label>
              <select
                className="select select-bordered w-full"
                aria-label="Mascota"
              >
                <option>Max - Perro (Juan Pérez)</option>
                <option>Luna - Gato (María González)</option>
                <option>Rocky - Perro (Carlos Ramírez)</option>
              </select>
            </div>
            <div>
              <label className="label">
                <span className="label-text">Fecha de Consulta</span>
              </label>
              <input
                type="date"
                className="input input-bordered w-full"
                aria-label="Fecha de consulta"
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text">Tipo de Evento</span>
              </label>
              <select
                className="select select-bordered w-full"
                aria-label="Tipo de evento"
              >
                <option>Consulta</option>
                <option>Tratamiento</option>
                <option>Vacuna</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="label">
                <span className="label-text">Diagnóstico / Observaciones</span>
              </label>
              <textarea
                className="textarea textarea-bordered w-full"
                rows={4}
                placeholder="Ingrese detalles del diagnóstico o tratamiento..."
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
          </div>
          <div className="modal-action">
            <button type="button" className="btn btn-primary">
              Guardar Registro
            </button>
            <label htmlFor="modal-historial-clinico" className="btn">
              Cerrar
            </label>
          </div>
        </form>
      </div>
    </div>
  </>
));

ModalHistorialClinico.displayName = "ModalHistorialClinico";

export default ModalHistorialClinico;
