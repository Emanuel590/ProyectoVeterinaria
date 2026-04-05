import { memo, useState, useEffect } from "react";
import { X } from "lucide-react";
import ComboBox from "../../../global/components/ComboBox";
import { toast } from "react-toastify";
import { vacunasService } from "../services/vacunas.service";
import { useAuth } from "../../moduloLogin/components/AuthContext";
import { useFetch } from "../../../global/hooks/useFetch";
import { ObtenerInventarioPorCategoria } from "../../moduloInventario/services/inventario.service";
import { mascotasService } from "../../moduloMascotas/services/mascotas.service";
import type { Mascota } from "../../moduloMascotas/types/mascota";
import type { ClienteResponse } from "../../moduloClientes/types/clientesinfo";
import type { VacunaRequest } from "../types/vacunas";
import type { CategoriaInfo } from "../../moduloInventario/types/categoriaType";
import type { InventarioPorCategoriaItem } from "../../moduloInventario/types/inventarioType";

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
    const { usuario } = useAuth();

    // Categorías de inventario (activas)
    const { data: categoriasData, loading: loadingCategorias } = useFetch<
      CategoriaInfo[]
    >("Inventario/Categorias");
    const categorias = (categoriasData ?? []).filter((c) => c.estadoID === 1);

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
      estadoID: 1,
      diasParaProximaAplicacion: 7,
    });

    const [loading, setLoading] = useState(false);

    // Flujo Categoría → Items
    const [categoriaSeleccionada, setCategoriaSeleccionada] =
      useState<number>(0);
    const [itemsPorCategoria, setItemsPorCategoria] = useState<
      InventarioPorCategoriaItem[]
    >([]);
    const [loadingItems, setLoadingItems] = useState(false);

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

    // Cargar items de inventario al seleccionar una categoría
    useEffect(() => {
      if (categoriaSeleccionada <= 0) {
        setItemsPorCategoria([]);
        setFormData((prev) => ({ ...prev, tipoVacunaID: 0 }));
        return;
      }
      const cargarItems = async () => {
        try {
          setLoadingItems(true);
          setFormData((prev) => ({ ...prev, tipoVacunaID: 0 }));
          const items = await ObtenerInventarioPorCategoria(
            categoriaSeleccionada,
          );
          setItemsPorCategoria(items);
        } catch {
          toast.error("Error al cargar los productos de la categoría");
          setItemsPorCategoria([]);
        } finally {
          setLoadingItems(false);
        }
      };
      cargarItems();
    }, [categoriaSeleccionada]);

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
          diasParaProximaAplicacion: 7,
        });
        setClienteSeleccionado("");
        setMascotasDelCliente([]);

        // Refrescar items de la categoría seleccionada (por si el stock llegó a 0)
        if (categoriaSeleccionada > 0) {
          const items = await ObtenerInventarioPorCategoria(
            categoriaSeleccionada,
          );
          setItemsPorCategoria(items);
        }
        setCategoriaSeleccionada(0);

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
                      <ComboBox
                        value={clienteSeleccionado}
                        onChange={(val) => setClienteSeleccionado(val)}
                        optionItems={clientes.map((c) => ({
                          label: c.nombre,
                          value: c.userID,
                        }))}
                        placeholder={
                          loadingClientes
                            ? "Cargando clientes..."
                            : "Seleccione un dueño"
                        }
                        disabled={loadingClientes}
                        allowCustom={false}
                      />
                    </div>

                    {/* Selector de Mascota (aparece después de seleccionar cliente) */}
                    <div className="col-span-2">
                      <label className="label">
                        <span className="label-text">
                          2. Seleccionar Mascota *
                        </span>
                      </label>
                      <ComboBox
                        value={formData.mascotaID}
                        onChange={(val) =>
                          setFormData({ ...formData, mascotaID: val })
                        }
                        optionItems={mascotasDelCliente.map((m) => ({
                          label: `${m.nombre} - ${m.especie} (${m.raza})`,
                          value: m.id,
                        }))}
                        placeholder={
                          !clienteSeleccionado
                            ? "Primero seleccione un dueño"
                            : loadingMascotas
                              ? "Cargando mascotas..."
                              : "Seleccione una mascota"
                        }
                        disabled={!clienteSeleccionado || loadingMascotas}
                        allowCustom={false}
                      />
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
                {false ? null : (
                  <>
                    {/* Categoría de inventario */}
                    <div className="col-span-2">
                      <label className="label">
                        <span className="label-text">
                          Categoría del producto *
                        </span>
                      </label>
                      <ComboBox
                        value={
                          categoriaSeleccionada > 0
                            ? String(categoriaSeleccionada)
                            : ""
                        }
                        onChange={(val) =>
                          setCategoriaSeleccionada(Number(val) || 0)
                        }
                        optionItems={categorias.map((c) => ({
                          label: c.nombre,
                          value: String(c.categoriaID),
                        }))}
                        placeholder={
                          loadingCategorias
                            ? "Cargando categorías..."
                            : "Seleccione una categoría"
                        }
                        disabled={loadingCategorias}
                        allowCustom={false}
                      />
                    </div>

                    {/* Tipo de vacuna / tratamiento (filtrado por categoría) */}
                    {categoriaSeleccionada > 0 && (
                      <div className="col-span-2">
                        <label className="label">
                          <span className="label-text">
                            Tipo de Vacuna o Desparasitación *
                          </span>
                        </label>
                        {loadingItems ? (
                          <div className="flex items-center gap-2 py-2">
                            <span className="loading loading-spinner loading-sm"></span>
                            <span className="text-sm text-base-content/70">
                              Cargando productos...
                            </span>
                          </div>
                        ) : itemsPorCategoria.length === 0 ? (
                          <div className="flex items-center gap-2 py-2 text-warning text-sm">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="w-5 h-5 shrink-0"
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
                            No hay productos disponibles en esta categoría.
                          </div>
                        ) : (
                          <ComboBox
                            value={
                              formData.tipoVacunaID > 0
                                ? String(formData.tipoVacunaID)
                                : ""
                            }
                            onChange={(val) =>
                              setFormData({
                                ...formData,
                                tipoVacunaID: parseInt(val) || 0,
                              })
                            }
                            optionItems={itemsPorCategoria.map((item) => ({
                              label: `${item.nombre} (Stock: ${item.stock})`,
                              value: String(item.tipoVacunaID),
                            }))}
                            placeholder="Seleccione un producto"
                            allowCustom={false}
                          />
                        )}
                      </div>
                    )}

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

                    {/* Próxima dosis */}
                    <div>
                      <label className="label">
                        <span className="label-text">Próxima dosis</span>
                      </label>
                      <select
                        className="select select-bordered w-full"
                        title="Próxima dosis"
                        value={formData.diasParaProximaAplicacion ?? 0}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            diasParaProximaAplicacion: Number(e.target.value),
                          })
                        }
                      >
                        <option value={0}>No aplica otra dosis</option>
                        <optgroup label="Semanas">
                          <option value={7}>1 semana</option>
                          <option value={14}>2 semanas</option>
                          <option value={21}>3 semanas</option>
                          <option value={28}>4 semanas</option>
                        </optgroup>
                        <optgroup label="Meses">
                          <option value={30}>1 mes</option>
                          <option value={60}>2 meses</option>
                          <option value={90}>3 meses</option>
                          <option value={120}>4 meses</option>
                          <option value={150}>5 meses</option>
                          <option value={180}>6 meses</option>
                          <option value={210}>7 meses</option>
                          <option value={240}>8 meses</option>
                          <option value={270}>9 meses</option>
                          <option value={300}>10 meses</option>
                          <option value={330}>11 meses</option>
                          <option value={365}>12 meses</option>
                        </optgroup>
                        <optgroup label="Años">
                          <option value={365}>1 año</option>
                          <option value={730}>2 años</option>
                          <option value={1095}>3 años</option>
                        </optgroup>
                      </select>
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
                    </div>
                  </>
                )}
              </div>

              <div className="modal-action">
                <button
                  type="submit"
                  className={`btn bg-emerald-600 hover:bg-emerald-700 text-white border-none ${loading ? "loading" : ""}`}
                  disabled={
                    loading || !formData.mascotaID || !formData.tipoVacunaID
                  }
                >
                  {loading ? "Registrando..." : "Registrar Vacuna"}
                </button>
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
