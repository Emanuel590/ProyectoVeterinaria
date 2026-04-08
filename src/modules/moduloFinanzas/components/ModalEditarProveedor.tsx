import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useFetchID } from "../../../global/hooks/useFetchID";
import type {
  ProveedorResponse,
  ProveedorUpdate,
} from "../types/proveedorInfo";
import type { InventarioResponse } from "../types/inventarioInfo";
import {
  EditarProveedor,
  ObtenerInventario,
} from "./services/proveedor.service";

type Props = {
  idModal: string;
  onSuccess: () => void;
  proveedorID: string;
};

const ModalEditarProveedor = ({
  idModal,
  onSuccess,
  proveedorID,
}: Props) => {
  const { dataID, loading, error, refetchID } = useFetchID<ProveedorResponse>(
    "Proveedor",
    proveedorID
  );

  const [inventarioID, setInventarioID] = useState("");
  const [precio, setPrecio] = useState(0);
  const [cantidad, setCantidad] = useState(0);
  const [numero, setNumero] = useState("");
  const [email, setEmail] = useState("");
  const [fechaCompra, setFechaCompra] = useState("");
  const [pagado, setPagado] = useState(0);
  const [estadoID, setEstadoID] = useState(1);

  const [inventario, setInventario] = useState<InventarioResponse[]>([]);

  useEffect(() => {
    if (proveedorID) refetchID();
  }, [proveedorID]);

  useEffect(() => {
    const cargarInventario = async () => {
      try {
        const res = await ObtenerInventario();
        setInventario(res);
      } catch {
        toast.error("Error cargando inventario");
      }
    };

    cargarInventario();
  }, []);

  useEffect(() => {
    if (dataID) {
      setInventarioID(dataID.inventarioID ?? "");
      setPrecio(dataID.precio ?? 0);
      setCantidad(dataID.cantidad ?? 0);
      setNumero(dataID.numero?.toString() ?? "");
      setEmail(dataID.email ?? "");
      setFechaCompra(
        dataID.fechaCompra ? new Date(dataID.fechaCompra).toISOString().split("T")[0] : ""
      );
      setPagado(dataID.pagado ?? 0);

      if (dataID.estado?.toLowerCase() === "pendiente") setEstadoID(3);
      else if (dataID.estado?.toLowerCase() === "completada") setEstadoID(4);
      else if (dataID.estado?.toLowerCase() === "cancelada") setEstadoID(5);
      else setEstadoID(1);
    }
  }, [dataID]);

  useEffect(() => {
    if (error) toast.error("Error cargando el proveedor");
  }, [error]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!inventarioID) return toast.error("Seleccione un inventario");
    if (!email.trim()) return toast.error("El correo es requerido");
    if (!numero.trim()) return toast.error("El número es requerido");

    const payload: ProveedorUpdate = {
      inventarioID,
      precio,
      cantidad,
      numero,
      email: email.trim(),
      fechaCompra,
      pagado,
      estadoID,
    };

    try {
      await EditarProveedor(proveedorID, payload);
      toast.success("Proveedor editado con éxito");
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
        "Error al editar el proveedor";

      toast.error(msg);
    }
  };

  return (
    <div>
      <input type="checkbox" id={idModal} className="modal-toggle" />
      <div className="modal" role="dialog">
        <div className="modal-box max-w-2xl">
          <div className="flex justify-end">
            <label htmlFor={idModal} className="text-black cursor-pointer">
              <X />
            </label>
          </div>

          <div className="text-center mb-4">
            <h2 className="font-bold text-lg">Editar Proveedor</h2>
          </div>

          {loading && <p className="text-center">Cargando...</p>}

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Inventario</legend>
                <select
                  className="select select-bordered w-full rounded-2xl"
                  value={inventarioID}
                  onChange={(e) => setInventarioID(e.target.value)}
                  required
                >
                  <option value="">Seleccione</option>
                  {inventario.map((item) => (
                    <option key={item.inventarioID} value={item.inventarioID}>
                      {item.nombre}
                    </option>
                  ))}
                </select>
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Precio</legend>
                <input
                  className="input w-full rounded-2xl"
                  type="number"
                  value={precio}
                  onChange={(e) => setPrecio(Number(e.target.value))}
                  required
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Cantidad</legend>
                <input
                  className="input w-full rounded-2xl"
                  type="number"
                  value={cantidad}
                  onChange={(e) => setCantidad(Number(e.target.value))}
                  required
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Número</legend>
                <input
                  className="input w-full rounded-2xl"
                  type="text"
                  value={numero}
                  onChange={(e) => setNumero(e.target.value)}
                  required
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Correo</legend>
                <input
                  className="input w-full rounded-2xl"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Fecha de compra</legend>
                <input
                  className="input w-full rounded-2xl"
                  type="date"
                  value={fechaCompra}
                  onChange={(e) => setFechaCompra(e.target.value)}
                  required
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Pagado</legend>
                <input
                  className="input w-full rounded-2xl"
                  type="number"
                  value={pagado}
                  onChange={(e) => setPagado(Number(e.target.value))}
                  required
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Estado</legend>
                <select
                  className="select select-bordered w-full rounded-2xl"
                  value={estadoID}
                  onChange={(e) => setEstadoID(Number(e.target.value))}
                  required
                >
                  <option value={1}>Activo</option>
                  <option value={3}>Pendiente</option>
                  <option value={4}>Completada</option>
                  <option value={5}>Cancelada</option>
                </select>
              </fieldset>
            </div>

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

export default ModalEditarProveedor;