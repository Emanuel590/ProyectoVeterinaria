import { memo } from "react";
import { X } from "lucide-react";

const ModalEditarMascota = memo(({ mascota }: { mascota: any | null }) => (
  <>
    <input type="checkbox" id="modal-editar-mascota" className="modal-toggle" />
    <div className="modal" role="dialog">
      <div className="modal-box max-w-2xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-[#263238]">Editar Mascota</h3>
          <label htmlFor="modal-editar-mascota" className="cursor-pointer">
            <X className="w-5 h-5" />
          </label>
        </div>
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">
                <span className="label-text">Nombre</span>
              </label>
              <input
                type="text"
                className="input input-bordered w-full"
                defaultValue={mascota?.nombre || ""}
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text">Especie</span>
              </label>
              <input
                type="text"
                className="input input-bordered w-full"
                defaultValue={mascota?.especie || ""}
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text">Raza</span>
              </label>
              <input
                type="text"
                className="input input-bordered w-full"
                defaultValue={mascota?.raza || ""}
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text">Edad</span>
              </label>
              <input
                type="number"
                className="input input-bordered w-full"
                defaultValue={mascota?.edad ?? ""}
              />
            </div>
            <div className="col-span-2">
              <label className="label">
                <span className="label-text">Dueño</span>
              </label>
              <input
                type="text"
                className="input input-bordered w-full"
                defaultValue={mascota?.clienteNombre || ""}
              />
            </div>
          </div>
          <div className="modal-action">
            <button type="button" className="btn btn-primary">
              Guardar
            </button>
            <label htmlFor="modal-editar-mascota" className="btn">
              Cancelar
            </label>
          </div>
        </form>
      </div>
    </div>
  </>
));

ModalEditarMascota.displayName = "ModalEditarMascota";
export default ModalEditarMascota;
