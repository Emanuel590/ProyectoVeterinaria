import { X } from "lucide-react";

const ModalAgregarTransaccion = ({ idModal }: { idModal: string }) => {
  return (
    <div>
      <input type="checkbox" id={idModal} className="modal-toggle" />
      <div className="modal" role="dialog">
        <div className="modal-box">
          <h2 className="font-bold text-lg text-center mb-4">
            Agregar Transacción
          </h2>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              className="input rounded-2xl"
              placeholder="Fecha (YYYY-MM-DD)"
            />
            <select className="select rounded-2xl">
              <option>Ingreso</option>
              <option>Egreso</option>
            </select>
            <input className="input rounded-2xl" placeholder="Monto (₡)" />
            <input className="input rounded-2xl" placeholder="Categoría" />
            <textarea
              className="textarea rounded-2xl md:col-span-2"
              placeholder="Concepto"
            />
          </form>
          <div className="flex justify-center gap-2 mt-6">
            <button className="btn bg-[#73B2D9] rounded-2xl">Guardar</button>
            <label
              htmlFor={idModal}
              className="btn rounded-2xl bg-red-500 text-white"
            >
              <X />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalAgregarTransaccion;
