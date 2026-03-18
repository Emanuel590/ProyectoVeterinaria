import { X } from "lucide-react";
import { useState } from "react";
import { toast } from "react-toastify";
import { useFetch } from "../../../global/hooks/useFetch";
import type { CategoriaInfo } from "../types/categoriaType";
import type { InventarioRequest } from "../types/inventarioType";
import { AgregarInventario } from "../services/inventario.service";

type Props = {
  idModal: string;
  onSuccess: () => void;
};

const ModalAgregar = ({ idModal, onSuccess }: Props) => {
  const { data: categorias } = useFetch<CategoriaInfo[]>(
    "Inventario/Categorias",
  );

  const [form, setForm] = useState<InventarioRequest>({
    nombre: "",
    categoriaID: 0,
    stock: 0,
    descripcion: "",
    estadoID: 1,
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "stock" || name === "categoriaID" ? +value : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.nombre.trim() || !form.categoriaID || !form.descripcion.trim())
      return toast.error("Debe completar todos los datos requeridos");
    if (form.stock < 0) return toast.error("El stock no puede ser negativo");

    try {
      await AgregarInventario(form);
      toast.success("Producto agregado con éxito");
      onSuccess();
      setForm({
        nombre: "",
        categoriaID: 0,
        stock: 0,
        descripcion: "",
        estadoID: 1,
      });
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
        "Error al agregar el producto";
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
            <h2 className="font-bold text-lg">Agregar Producto</h2>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Nombre</legend>
                <input
                  className="input w-full rounded-2xl"
                  type="text"
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  required
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Categoría</legend>
                <select
                  name="categoriaID"
                  className="select w-full"
                  value={form.categoriaID}
                  onChange={handleChange}
                >
                  <option value={0}>Seleccionar categoría</option>
                  {(categorias ?? [])
                    .filter((c) => c.estado === "Activo")
                    .map((c) => (
                      <option key={c.categoriaID} value={c.categoriaID}>
                        {c.nombre}
                      </option>
                    ))}
                </select>
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Stock</legend>
                <input
                  className="input w-full rounded-2xl"
                  type="number"
                  name="stock"
                  value={form.stock}
                  onChange={handleChange}
                  min={0}
                  required
                />
              </fieldset>
              <fieldset className="fieldset md:col-span-2">
                <legend className="fieldset-legend">Descripción</legend>
                <textarea
                  className="textarea w-full rounded-2xl"
                  name="descripcion"
                  value={form.descripcion}
                  onChange={handleChange}
                />
              </fieldset>
            </div>
            <div className="text-center mt-6">
              <button type="submit" className="btn bg-[#73B2D9] rounded-2xl">
                Agregar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ModalAgregar;
