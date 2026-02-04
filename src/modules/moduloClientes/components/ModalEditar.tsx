import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import type { ClienteEditAdmin } from "../types/clientesinfo";
import { useFetchID } from "../../../global/hooks/useFetchID";
import { EditarCliente } from "../services/ClienteServices";

type Props = {
  idModal: string;
  onSuccess: () => void;
  cliente: string; 
};



const ModalEditar = ({ idModal, onSuccess, cliente }: Props) => {
  const [form, setForm] = useState<ClienteEditAdmin>({
    nombre: "",
    correo: "",
    fecha: "",
    telefono: 0,
    primerApellido: "",
    segundoApellido: "",
  });

  const { dataID, loading, error, refetchID } = useFetchID<ClienteEditAdmin>(
    "Clientes",
    cliente
  );

    const manejoErrores = () => {
        if (form.nombre === "") return toast.error("El nombre es requerido")
        if (form.primerApellido === "") return toast.error("El primer apellido es requerido")
        if (form.segundoApellido === "") return toast.error("El segundo apellido es requerido")
        if (form.telefono === 0) return toast.error("El telefono es requerido")
        if (form.correo === ""){ return toast.error("El correo es requerido") } else {toast.error("No se pudo editar el usuario o el correo es repetido");}
        
    }

  useEffect(() => {
    if (!cliente) return;
    refetchID();
  }, [cliente, refetchID]);

  useEffect(() => {
    if (!dataID) return;

    setForm({
      nombre: dataID.nombre ?? "",
      correo: dataID.correo ?? "",
      telefono: Number(dataID.telefono) || 0,
      fecha: dataID.fecha,
      primerApellido: dataID.primerApellido ?? "",
      segundoApellido: dataID.segundoApellido ?? "",
    });
  }, [dataID]);



  // si hay error al cargar
  useEffect(() => {
    if (error) toast.error("Error cargando el usuario");
  }, [error]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: name === "telefono" ? Number(value) || 0 : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await EditarCliente(cliente, form);

      toast.success("Usuario editado con éxito");
      onSuccess();
    } catch (err) {
      manejoErrores()
    }
  };

  return (
    <div>
      <input type="checkbox" id={idModal} className="modal-toggle" />
      <div className="modal" role="dialog">
        <div className="modal-box">
          <div className="text-center mb-4">
            <h2 className="font-bold text-lg">Editar Usuario</h2>
          </div>

          {loading && <p className="text-center">Cargando...</p>}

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
                  
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Primer Apellido</legend>
                <input
                  className="input w-full rounded-2xl"
                  type="text"
                  name="primerApellido"
                  value={form.primerApellido}
                  onChange={handleChange}
                  
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Segundo Apellido</legend>
                <input
                  className="input w-full rounded-2xl"
                  type="text"
                  name="segundoApellido"
                  value={form.segundoApellido}
                  onChange={handleChange}
                  
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Correo</legend>
                <input
                  className="input w-full rounded-2xl"
                  type="email"
                  name="correo"
                  value={form.correo}
                  onChange={handleChange}
                  
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Fecha</legend>
                <input
                  className="input w-full rounded-2xl"
                  type="datetime-local"
                  name="fecha"
                  value={form.fecha}
                  onChange={handleChange}
                  required
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Telefono</legend>
                <input
                  className="input w-full rounded-2xl"
                  type="number"
                  name="telefono"
                  value={form.telefono}
                  onChange={handleChange}
                  
                />
              </fieldset>
            </div>

            <div className="text-center mt-6">
              <button
                type="submit"
                className="btn bg-[#73B2D9] rounded-2xl"
                disabled={loading || !cliente}
              >
                Editar
              </button>
            </div>
          </form>

          <div className="modal-action">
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

export default ModalEditar;
