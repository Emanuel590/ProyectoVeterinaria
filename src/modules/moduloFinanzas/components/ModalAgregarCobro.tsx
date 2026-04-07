import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import type { ProveedorRequest } from "../types/proveedorInfo";
import { AgregarProveedor, ObtenerInventario } from "./services/proveedor.service";

type Props = {
  idModal: string;
  onSuccess: () => void;
};

type InventarioResponse = {
  inventarioID: string;
  nombre: string;
};

const ModalAgregarCobro = ({ idModal, onSuccess }: Props) => {
  const [inventarioID, setInventarioID] = useState("");
  const [inventarios, setInventarios] = useState<InventarioResponse[]>([]);
  const [precio, setPrecio] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [numero, setNumero] = useState("");
  const [email, setEmail] = useState("");
  const [fechaCompra, setFechaCompra] = useState("");
  const [pagado, setPagado] = useState("");

  useEffect(() => {
    const cargarInventario = async () => {
      try {
        const data = await ObtenerInventario();
        setInventarios(data);
      } catch (error) {
        toast.error("No se pudo cargar el inventario");
      }
    };

    cargarInventario();
  }, []);

  const limpiarFormulario = () => {
    setInventarioID("");
    setPrecio("");
    setCantidad("");
    setNumero("");
    setEmail("");
    setFechaCompra("");
    setPagado("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !inventarioID.trim() ||
      !precio.trim() ||
      !cantidad.trim() ||
      !numero.trim() ||
      !email.trim() ||
      !fechaCompra.trim() ||
      !pagado.trim()
    ) {
      return toast.error("Complete los datos");
    }

    try {
      const payload: ProveedorRequest = {
        inventarioID,
        precio: Number(precio),
        cantidad: Number(cantidad),
        numero: Number(numero),
        email: email.trim(),
        fechaCompra: fechaCompra,
        pagado: Number(pagado),
        estadoID: 1,
        proveedorID: "",
      };

      await AgregarProveedor(payload);
      toast.success("Proveedor agregado con éxito");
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
        "Error al agregar el proveedor";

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
            Agregar Proveedor
          </h2>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <select
              className="select rounded-2xl md:col-span-2"
              value={inventarioID}
              onChange={(e) => setInventarioID(e.target.value)}
              required
            >
              <option value="">Seleccione un producto</option>
              {inventarios.map((item) => (
                <option key={item.inventarioID} value={item.inventarioID}>
                  {item.nombre}
                </option>
              ))}
            </select>

            <input
              className="input rounded-2xl"
              placeholder="Precio"
              type="number"
              min={0}
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
              required
            />

            <input
              className="input rounded-2xl"
              placeholder="Cantidad"
              type="number"
              min={0}
              value={cantidad}
              onChange={(e) => setCantidad(e.target.value)}
              required
            />

            <input
              className="input rounded-2xl"
              placeholder="Número telefónico"
              type="number"
              min={0}
              value={numero}
              onChange={(e) => setNumero(e.target.value)}
              required
            />

            <input
              className="input rounded-2xl md:col-span-2"
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              className="input rounded-2xl"
              type="date"
              value={fechaCompra}
              onChange={(e) => setFechaCompra(e.target.value)}
              required
            />

            <input
              className="input rounded-2xl"
              placeholder="Pagado"
              type="number"
              min={0}
              value={pagado}
              onChange={(e) => setPagado(e.target.value)}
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

export default ModalAgregarCobro;