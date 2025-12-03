import { memo } from "react";
import { X } from "lucide-react";

const ModalRegistrarMascota = memo(() => (
  <>
    <input
      type="checkbox"
      id="modal-registrar-mascota"
      className="modal-toggle"
    />
    <div className="modal" role="dialog">
      <div className="modal-box max-w-2xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-[#263238]">
            Registrar Nueva Mascota
          </h3>
          <label htmlFor="modal-registrar-mascota" className="cursor-pointer">
            <X className="w-5 h-5" />
          </label>
        </div>
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">
                <span className="label-text">Nombre de la Mascota</span>
              </label>
              <input
                type="text"
                className="input input-bordered w-full"
                placeholder="Ej: Max"
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text">Especie</span>
              </label>
              <select
                className="select select-bordered w-full"
                aria-label="Especie"
              >
                <option>Perro</option>
                <option>Gato</option>
                <option>Ave</option>
                <option>Otro</option>
              </select>
            </div>
            <div>
              <label className="label">
                <span className="label-text">Raza</span>
              </label>
              <input
                type="text"
                className="input input-bordered w-full"
                placeholder="Ej: Labrador"
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text">Edad (años)</span>
              </label>
              <input
                type="number"
                className="input input-bordered w-full"
                placeholder="3"
              />
            </div>
            <div className="col-span-2">
              <label className="label">
                <span className="label-text">Cliente (Dueño)</span>
              </label>
              <select
                className="select select-bordered w-full"
                aria-label="Cliente"
              >
                <option>Seleccionar cliente...</option>
                <option>Juan Pérez</option>
                <option>María González</option>
                <option>Carlos Ramírez</option>
              </select>
            </div>
          </div>
          <div className="modal-action">
            <button type="button" className="btn btn-primary">
              Guardar
            </button>
            <label htmlFor="modal-registrar-mascota" className="btn">
              Cancelar
            </label>
          </div>
        </form>
      </div>
    </div>
  </>
));

ModalRegistrarMascota.displayName = "ModalRegistrarMascota";

export default ModalRegistrarMascota;
