import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useFetchID } from "../../../global/hooks/useFetchID";
import type { CategoriaInfo, CategoriaRequest } from "../types/categoriaType";
import { EditarCategoriaService } from "../services/inventario.service";

type Props = {
  idModal: string;
  onSuccess: () => void;
  categoriaID: number;
};

const ModalEditarCategoria = ({ idModal, onSuccess, categoriaID }: Props) => {
  const { dataID, loading, error, refetchID } = useFetchID<CategoriaInfo>(
    "Inventario/Categorias",
    categoriaID,
  );
  const [nombre, setNombre] = useState("");

  useEffect(() => {
    if (categoriaID > 0) refetchID();
  }, [categoriaID]);

  useEffect(() => {
    if (dataID) setNombre(dataID.nombre ?? "");
  }, [dataID]);

  useEffect(() => {
    if (error) toast.error("Error cargando la categoría");
  }, [error]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!nombre.trim()) return toast.error("El nombre es requerido");

    const payload: CategoriaRequest = {
      nombre: nombre.trim(),
      estadoID: dataID?.estadoID ?? 1,
    };
    try {
      await EditarCategoriaService(categoriaID, payload);
      toast.success("Categoría editada con éxito");
      onSuccess();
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
        "Error al editar la categoría";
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
            <h2 className="font-bold text-lg">Editar Categoría</h2>
          </div>
          {loading && <p className="text-center">Cargando...</p>}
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

export default ModalEditarCategoria;
