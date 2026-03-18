import { X } from "lucide-react";
import { useState } from "react";
import { toast } from "react-toastify";
import type { CategoriaRequest } from "../types/categoriaType";
import { AgregarCategoria } from "../services/inventario.service";

type Props = {
  idModal: string;
  onSuccess: () => void;
};

const ModalAgregarCategoria = ({ idModal, onSuccess }: Props) => {
  const [nombre, setNombre] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!nombre.trim()) return toast.error("Complete los datos");

    const payload: CategoriaRequest = { nombre: nombre.trim(), estadoID: 1 };
    try {
      await AgregarCategoria(payload);
      toast.success("Categoría agregada con éxito");
      onSuccess();
      setNombre("");
      const modal = document.getElementById(idModal) as HTMLInputElement | null;
      if (modal) modal.checked = false;
    } catch (err: any) {
      const data = err?.response?.data;
      const msg =
        data?.message ??
        data?.title ??
        (data?.errors
          ? Object.values(data.errors as Record<string, string[]>)
              .flat()
              .join(", ")
          : null) ??
        "Error al agregar la categoría";
      toast.error(msg);
    }
  };

  return (
    <div>
      <input type="checkbox" id={idModal} className="modal-toggle" />
      <div className="modal" role="dialog">
        <div className="modal-box">
          <div className="flex justify-end">
            <label htmlFor={idModal} className="text-black cursor-pointer">
              <X />
            </label>
          </div>
          <div className="text-center mb-4">
            <h2 className="font-bold text-lg">Agregar Categoría</h2>
          </div>
          <form onSubmit={handleSubmit}>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Nombre</legend>
              <input
                className="input w-full rounded-2xl"
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </fieldset>
            <div className="text-center mt-6">
              <button type="submit" className="btn bg-[#73B2D9] rounded-2xl">
                Guardar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ModalAgregarCategoria;
