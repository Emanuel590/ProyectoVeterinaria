import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import type { FacturasRequest, UsuarioOption } from "../types/tableFacInfo";
import { AgregarFactura, ObtenerUsuariosFactura } from "./services/facturas.service";

type Props = {
  idModal: string;
  onSuccess: () => void;
};

const ModalAgregarFactura = ({ idModal, onSuccess }: Props) => {
  const [usuarios, setUsuarios] = useState<UsuarioOption[]>([]);
  const [userID, setUserID] = useState("");
  const [fecha, setFecha] = useState("");
  const [monto, setMonto] = useState("");
  const [detalle, setDetalle] = useState("");

  useEffect(() => {
    const cargarUsuarios = async () => {
      try {
        const data = await ObtenerUsuariosFactura();
        setUsuarios(data);
      } catch (error) {
        toast.error("No se pudieron cargar los usuarios");
      }
    };

    cargarUsuarios();
  }, []);

  const limpiarFormulario = () => {
    setUserID("");
    setFecha("");
    setMonto("");
    setDetalle("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!userID || !fecha.trim() || !monto.trim() || !detalle.trim()) {
      return toast.error("Complete los datos");
    }

    try {
      const payload: FacturasRequest = {
        userID,
        fecha,
        monto: Number(monto),
        detalle: detalle.trim(),
        estadoID: 1,
      };

      await AgregarFactura(payload);
      toast.success("Factura agregada con éxito");
      onSuccess();
      limpiarFormulario();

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
        "Error al agregar la factura";

      console.log(msg);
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

          <h2 className="font-bold text-lg text-center mb-4">
            Agregar Factura
          </h2>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <select
              className="select rounded-2xl md:col-span-2"
              value={userID}
              onChange={(e) => setUserID(e.target.value)}
              required
            >
              <option value="">Seleccione un cliente</option>
              {usuarios.map((u) => (
                <option key={u.userID} value={u.userID}>
                  {u.nombre} {u.primerApellido ?? ""} {u.segundoApellido ?? ""}
                  {u.correo ? ` - ${u.correo}` : ""}
                </option>
              ))}
            </select>

            <input
              className="input rounded-2xl"
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              required
            />

            <input
              className="input rounded-2xl"
              placeholder="Monto (₡)"
              type="number"
              min={0}
              value={monto}
              onChange={(e) => setMonto(e.target.value)}
              required
            />

            <textarea
              className="textarea rounded-2xl md:col-span-2"
              placeholder="Detalle"
              value={detalle}
              onChange={(e) => setDetalle(e.target.value)}
              required
            />

            <div className="md:col-span-2 flex justify-center gap-2 mt-6">
              <button
                type="submit"
                className="btn bg-[#73B2D9] rounded-2xl text-white"
              >
                Guardar
              </button>

              <label
                htmlFor={idModal}
                className="btn rounded-2xl bg-red-500 text-white"
              >
                <X />
              </label>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ModalAgregarFactura;