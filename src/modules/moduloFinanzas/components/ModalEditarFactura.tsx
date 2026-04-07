import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useFetchID } from "../../../global/hooks/useFetchID";
import type {
  FacturasResponse,
  FacturasUpdate,
  UsuarioOption,
} from "../types/tableFacInfo";
import {
  EditarFactura,
  ObtenerUsuariosFactura,
} from "./services/facturas.service";

type Props = {
  idModal: string;
  onSuccess: () => void;
  facturaID: string;
};

const ModalEditarFactura = ({
  idModal,
  onSuccess,
  facturaID,
}: Props) => {
  const { dataID, loading, error, refetchID } = useFetchID<FacturasResponse>(
    "Facturas",
    facturaID
  );

  const [fecha, setFecha] = useState("");
  const [monto, setMonto] = useState(0);
  const [detalle, setDetalle] = useState("");
  const [userID, setUserID] = useState("");
  const [estadoID, setEstadoID] = useState(1);

  const [usuarios, setUsuarios] = useState<UsuarioOption[]>([]);

  useEffect(() => {
    if (facturaID) refetchID();
  }, [facturaID]);

  useEffect(() => {
    const cargarUsuarios = async () => {
      try {
        const res = await ObtenerUsuariosFactura();
        setUsuarios(res);
      } catch {
        toast.error("Error cargando los clientes");
      }
    };

    cargarUsuarios();
  }, []);

  useEffect(() => {
    if (dataID) {
      setFecha(
        dataID.fecha
          ? new Date(dataID.fecha).toISOString().split("T")[0]
          : ""
      );
      setMonto(dataID.monto ?? 0);
      setDetalle(dataID.detalle ?? "");

      if (dataID.userID) {
        setUserID(dataID.userID);
      }

      if (dataID.estado?.toLowerCase() === "pendiente") setEstadoID(3);
      else if (dataID.estado?.toLowerCase() === "completada") setEstadoID(4);
      else if (dataID.estado?.toLowerCase() === "cancelada") setEstadoID(5);
      else setEstadoID(1);
    }
  }, [dataID]);

  useEffect(() => {
    if (error) toast.error("Error cargando la factura");
  }, [error]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!userID) return toast.error("Seleccione un cliente");
    if (!detalle.trim()) return toast.error("El detalle es requerido");
    if (!fecha) return toast.error("La fecha es requerida");

    const payload: FacturasUpdate = {
      fecha,
      monto,
      detalle: detalle.trim(),
      userID,
      estadoID,
    };

    try {
      await EditarFactura(facturaID, payload);
      toast.success("Factura editada con éxito");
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
        "Error al editar la factura";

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
            <h2 className="font-bold text-lg">Editar Factura</h2>
          </div>

          {loading && <p className="text-center">Cargando...</p>}

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Cliente</legend>
                <select
                  className="select select-bordered w-full rounded-2xl"
                  value={userID}
                  onChange={(e) => setUserID(e.target.value)}
                  required
                >
                  <option value="">Seleccione</option>
                  {usuarios.map((u) => (
                    <option key={u.userID} value={u.userID}>
                      {`${u.nombre} ${u.primerApellido ?? ""} ${u.segundoApellido ?? ""}`.trim()}
                    </option>
                  ))}
                </select>
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Fecha</legend>
                <input
                  className="input w-full rounded-2xl"
                  type="date"
                  value={fecha}
                  onChange={(e) => setFecha(e.target.value)}
                  required
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Monto</legend>
                <input
                  className="input w-full rounded-2xl"
                  type="number"
                  value={monto}
                  onChange={(e) => setMonto(Number(e.target.value))}
                  required
                />
              </fieldset>

              <fieldset className="fieldset md:col-span-2">
                <legend className="fieldset-legend">Detalle</legend>
                <textarea
                  className="textarea textarea-bordered w-full rounded-2xl"
                  value={detalle}
                  onChange={(e) => setDetalle(e.target.value)}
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

export default ModalEditarFactura;