import { memo, useState, useEffect } from "react";
import { X } from "lucide-react";
import { toast } from "react-toastify";
import { vacunasService } from "../services/vacunas.service";
import { useTiposVacunasInventario } from "../hooks/useVacunas";
import { useAuth } from "../../moduloLogin/components/AuthContext";
import { useFetch } from "../../../global/hooks/useFetch";
import { mascotasService } from "../../moduloMascotas/services/mascotas.service";
import type { Mascota } from "../../moduloMascotas/types/mascota";
import type { ClienteResponse } from "../../moduloClientes/types/clientesinfo";
import type { VacunaRequest } from "../types/vacunas";

interface ModalAgregarVacunaProps {
  mascotaID?: string;
  nombreMascota?: string;
  empleadoID?: string; // ID del veterinario que registra
  onSuccess?: () => void;
  modalId?: string; // ID personalizado del modal (default: 'modal-agregar-vacuna')
}

const ModalAgregarVacuna = memo(
  ({
    mascotaID,
    nombreMascota,
    empleadoID,
    onSuccess,
    modalId = "modal-agregar-vacuna",
  }: ModalAgregarVacunaProps) => {
    // Hook para obtener tipos de vacunas del backend
    const {
      tiposVacunas,
      loading: loadingTipos,
      refetch: refetchTipos,
    } = useTiposVacunasInventario();
    const { usuario } = useAuth();

    // Clientes desde la API
    const { data: clientesData, loading: loadingClientes } =
      useFetch<ClienteResponse[]>("Clientes");
    const clientes = clientesData ?? [];

    const [formData, setFormData] = useState<VacunaRequest>({
      mascotaID: mascotaID || "",
      tipoVacunaID: 0,
      fechaAplicacion: new Date().toISOString().split("T")[0],
      empleadoID: empleadoID || usuario?.userID || "",
      observaciones: "",
      estadoID: 1, // 1 = Activo
    });

    const [loading, setLoading] = useState(false);

    // Estados para el flujo: Cliente -> Mascota
    const [clienteSeleccionado, setClienteSeleccionado] = useState<string>("");
    const [mascotasDelCliente, setMascotasDelCliente] = useState<Mascota[]>([]);
    const [loadingMascotas, setLoadingMascotas] = useState(false);

    // Cargar mascotas cuando se selecciona un cliente
    useEffect(() => {
      const cargarMascotasDelCliente = async () => {
        if (clienteSeleccionado && !mascotaID) {
          try {
            setLoadingMascotas(true);
            const mascotasData =
              await mascotasService.obtenerPorUsuario(clienteSeleccionado);
            setMascotasDelCliente(mascotasData);
            // Limpiar mascota seleccionada cuando cambia el cliente
            setFormData((prev) => ({ ...prev, mascotaID: "" }));
          } catch (err) {
            toast.error("Error al cargar las mascotas del cliente");
            setMascotasDelCliente([]);
          } finally {
            setLoadingMascotas(false);
          }
        }
      };
      cargarMascotasDelCliente();
    }, [clienteSeleccionado, mascotaID]);

    // Actualizar mascotaID en el form cuando cambia el prop (pre-selección desde el tab)
    useEffect(() => {
      if (mascotaID) {
        setFormData((prev) => ({ ...prev, mascotaID }));
      }
    }, [mascotaID]);

    // Actualizar empleadoID: prop tiene prioridad, si no usa el usuario logueado
    useEffect(() => {
      const id = empleadoID || usuario?.userID || "";
      setFormData((prev) => ({ ...prev, empleadoID: id }));
    }, [empleadoID, usuario]);

    // Actualizar mascotaID si se pasa como prop
    useEffect(() => {
      if (mascotaID) {
        setFormData((prev) => ({ ...prev, mascotaID }));
      }
    }, [mascotaID]);

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();

      // Verificar que el usuario tenga rol de admin (1) o empleado (2)
      if (!usuario || (usuario.roleID !== 1 && usuario.roleID !== 2)) {
        toast.error("No tienes permisos para registrar vacunas.");
        return;
      }

      setLoading(true);

      try {
        await vacunasService.agregar(formData);
        toast.success("¡Vacuna registrada exitosamente!");

        // Resetear formulario
        setFormData({
          mascotaID: mascotaID || "",
          tipoVacunaID: 0,
          fechaAplicacion: new Date().toISOString().split("T")[0],
          empleadoID: empleadoID || usuario?.userID || "",
          observaciones: "",
          estadoID: 1,
        });
        setClienteSeleccionado("");
        setMascotasDelCliente([]);

        // Refrescar tipos disponibles (por si el stock llegó a 0)
        await refetchTipos();

        const checkbox = document.getElementById(modalId) as HTMLInputElement;
        if (checkbox) checkbox.checked = false;
        if (onSuccess) onSuccess();
      } catch (err: any) {
        const data = err?.response?.data;
        const msgApi: string = data?.message ?? err?.message ?? "";
        const errorMsg = msgApi.toLowerCase().includes("empleado")
          ? "Tu usuario no está registrado como empleado en el sistema. Contacta al administrador."
          : msgApi ||
            (data?.errors
              ? Object.values(data.errors as Record<string, string[]>)
                  .flat()
                  .join(", ")
              : null) ||
            "Error al agregar la vacuna. Por favor, intente nuevamente.";
        toast.error(errorMsg);
      } finally {
        setLoading(false);
      }
    };

    return (
      <>
        <input type="checkbox" id={modalId} className="modal-toggle" />
        <div className="modal" role="dialog">
          <div className="modal-box max-w-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-[#263238]">
                Registrar Vacuna o Desparasitación
              </h3>
              <label htmlFor={modalId} className="cursor-pointer">
                <X className="w-5 h-5" />
              </label>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {/* Flujo: Primero seleccionar Cliente, luego Mascota */}
                {!mascotaID && (
                  <>
                    {/* Selector de Cliente */}
                    <div className="col-span-2">
                      <label className="label">
                        <span className="label-text">
                          1. Seleccionar Dueño *
                        </span>
                      </label>
                      <select
                        className="select select-bordered w-full"
                        value={clienteSeleccionado}
                        onChange={(e) => setClienteSeleccionado(e.target.value)}
                        disabled={loadingClientes}
                        required
                      >
                        <option value="">
                          {loadingClientes
                            ? "Cargando clientes..."
                            : "Seleccione un dueño"}
                        </option>
                        {clientes.map((cliente) => (
                          <option key={cliente.userID} value={cliente.userID}>
                            {cliente.nombreCompleto ||
                              `${cliente.nombre} ${cliente.primerApellido} ${cliente.segundoApellido}`}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Selector de Mascota (aparece después de seleccionar cliente) */}
                    <div className="col-span-2">
                      <label className="label">
                        <span className="label-text">
                          2. Seleccionar Mascota *
                        </span>
                      </label>
                      <select
                        className="select select-bordered w-full"
                        value={formData.mascotaID}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            mascotaID: e.target.value,
                          })
                        }
                        disabled={!clienteSeleccionado || loadingMascotas}
                        required
                      >
                        <option value="">
                          {!clienteSeleccionado
                            ? "Primero seleccione un dueño"
                            : loadingMascotas
                              ? "Cargando mascotas..."
                              : "Seleccione una mascota"}
                        </option>
                        {mascotasDelCliente.map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.nombre} - {m.especie} ({m.raza})
                          </option>
                        ))}
                      </select>
                      {clienteSeleccionado &&
                        mascotasDelCliente.length === 0 &&
                        !loadingMascotas && (
                          <label className="label">
                            <span className="label-text-alt text-warning">
                              Este cliente no tiene mascotas registradas
                            </span>
                          </label>
                        )}
                    </div>
                  </>
                )}

                {/* Mostrar nombre de mascota si se pasa como prop */}
                {mascotaID && nombreMascota && (
                  <div className="col-span-2">
                    <label className="label">
                      <span className="label-text">Mascota</span>
                    </label>
                    <input
                      type="text"
                      className="input input-bordered w-full"
                      value={nombreMascota}
                      disabled
                    />
                  </div>
                )}

                {/* Estado vacío: sin vacunas en inventario */}
                {!loadingTipos && tiposVacunas.length === 0 ? (
                  <div className="col-span-2 flex flex-col items-center gap-3 py-6 text-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-12 h-12 text-warning opacity-70"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                      />
                    </svg>
                    <p className="font-semibold text-base-content">
                      Sin vacunas disponibles
                    </p>
                    <p className="text-sm text-base-content/60">
                      No hay vacunas activas con stock en inventario.
                      <br />
                      Agrega productos con categoría <strong>
                        "Vacuna"
                      </strong>{" "}
                      para poder registrar aplicaciones.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Tipo de vacuna */}
                    <div className="col-span-2">
                      <label className="label">
                        <span className="label-text">
                          Tipo de Vacuna o Desparasitación *
                        </span>
                      </label>
                      <select
                        className="select select-bordered w-full"
                        value={formData.tipoVacunaID}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            tipoVacunaID: parseInt(e.target.value),
                          })
                        }
                        required
                        disabled={loadingTipos}
                      >
                        <option value={0}>
                          {loadingTipos
                            ? "Cargando tipos..."
                            : "Seleccione un tipo"}
                        </option>
                        {tiposVacunas.map((tipo) => (
                          <option
                            key={tipo.tipoVacunaID}
                            value={tipo.tipoVacunaID}
                          >
                            {tipo.nombre}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Fecha de aplicación */}
                    <div>
                      <label className="label">
                        <span className="label-text">
                          Fecha de Aplicación *
                        </span>
                      </label>
                      <input
                        type="date"
                        className="input input-bordered w-full"
                        value={formData.fechaAplicacion}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            fechaAplicacion: e.target.value,
                          })
                        }
                        max={new Date().toISOString().split("T")[0]}
                        required
                      />
                    </div>

                    {/* Días para próxima dosis */}
                    <div>
                      <label className="label">
                        <span className="label-text">
                          Días para próxima dosis
                        </span>
                      </label>
                      <input
                        type="number"
                        className="input input-bordered w-full"
                        value={30}
                        disabled
                        title="Se calcula automáticamente en 30 días"
                      />
                    </div>

                    {/* Observaciones */}
                    <div className="col-span-2">
                      <label className="label">
                        <span className="label-text">Observaciones</span>
                      </label>
                      <textarea
                        className="textarea textarea-bordered w-full"
                        value={formData.observaciones}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            observaciones: e.target.value,
                          })
                        }
                        placeholder="Observaciones adicionales (opcional)"
                        rows={3}
                      />
                      <label className="label">
                        <span className="label-text-alt">
                          La próxima aplicación se calculará automáticamente (30
                          días después)
                        </span>
                      </label>
                    </div>
                  </>
                )}
              </div>

              <div className="modal-action">
                {!loadingTipos && tiposVacunas.length > 0 && (
                  <button
                    type="submit"
                    className={`btn bg-emerald-600 hover:bg-emerald-700 text-white border-none ${loading ? "loading" : ""}`}
                    disabled={
                      loading || !formData.mascotaID || !formData.tipoVacunaID
                    }
                  >
                    {loading ? "Registrando..." : "Registrar Vacuna"}
                  </button>
                )}
                <label
                  htmlFor={modalId}
                  className="btn bg-red-500 hover:bg-red-600 text-white border-none"
                >
                  Cerrar
                </label>
              </div>
            </form>
          </div>
        </div>
      </>
    );
  },
);

ModalAgregarVacuna.displayName = "ModalAgregarVacuna";

export default ModalAgregarVacuna;
