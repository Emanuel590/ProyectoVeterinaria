import { memo, useState, useEffect, useCallback } from "react";
import { X } from "lucide-react";
import { useFetch } from "../../../global/hooks/useFetch";
import type { ClienteResponse } from "../../moduloClientes/types/clientesinfo";
import ComboBox from "../../../global/components/ComboBox";
import type { EspeciesResponse } from "../../moduloEspecies/types/EspeciesType";
import { mascotasService } from "../services/mascotas.service";
interface EspecieResponse {
  especieID: number;
  nombre: string;
}

interface RazaResponse {
  razaID: number;
  nombre: string;
  especieID: number;
}

interface Props {
  onGuardado?: () => void;
}
const ModalRegistrarMascota = memo(({ onGuardado }: Props) => {
  const { data: clientes } = useFetch<ClienteResponse[]>("Clientes");
  const { data: especies } = useFetch<EspeciesResponse[]>("Mascotas/especies");

  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState<number | "">("");
  const [especieSeleccionada, setEspecieSeleccionada] =
    useState<EspeciesResponse | null>(null);
  const [razasDisponibles, setRazasDisponibles] = useState<RazaResponse[]>([]);
  const [razaSeleccionada, setRazaSeleccionada] = useState<RazaResponse | null>(
    null,
  );
  const [razaNombre, setRazaNombre] = useState("");
  const [clienteId, setClienteId] = useState("");
  const [loadingRazas, setLoadingRazas] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Filtrar solo clientes activos
  const clientesActivos = (clientes ?? []).filter((c) => c.estado === "Activo");

  // Cargar razas cuando cambia la especie seleccionada
  useEffect(() => {
    if (!especieSeleccionada) {
      setRazasDisponibles([]);
      setRazaSeleccionada(null);
      setRazaNombre("");
      return;
    }
    setLoadingRazas(true);
    setRazaSeleccionada(null);
    setRazaNombre("");
    fetch(
      `${import.meta.env.VITE_API_URL}/Mascotas/razas?especieID=${especieSeleccionada.especieID}`,
    )
      .then((r) => r.json())
      .then((data: RazaResponse[]) => setRazasDisponibles(data))
      .catch(() => setRazasDisponibles([]))
      .finally(() => setLoadingRazas(false));
  }, [especieSeleccionada]);

  const cerrarModal = useCallback(() => {
    const el = document.getElementById(
      "modal-registrar-mascota",
    ) as HTMLInputElement | null;
    if (el) el.checked = false;
  }, []);

  const resetForm = useCallback(() => {
    setNombre("");
    setEdad("");
    setEspecieSeleccionada(null);
    setRazaSeleccionada(null);
    setRazaNombre("");
    setClienteId("");
    setError(null);
  }, []);

  const handleGuardar = useCallback(async () => {
    setError(null);

    if (!nombre.trim()) {
      setError("El nombre es requerido.");
      return;
    }
    if (!clienteId) {
      setError("Debes seleccionar un cliente.");
      return;
    }
    if (!razaSeleccionada) {
      setError("Debes seleccionar una raza válida de la lista.");
      return;
    }
    if (edad === "" || edad < 0) {
      setError("La edad es requerida y debe ser >= 0.");
      return;
    }

    try {
      setGuardando(true);
      await mascotasService.crear({
        userID: clienteId,
        nombre: nombre.trim(),
        razaID: razaSeleccionada.razaID,
        edad: Number(edad),
        estadoID: 1,
      });
      resetForm();
      cerrarModal();
      onGuardado?.();
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ?? "Error al guardar la mascota.";
      setError(msg);
    } finally {
      setGuardando(false);
    }
  }, [
    nombre,
    clienteId,
    razaSeleccionada,
    edad,
    resetForm,
    cerrarModal,
    onGuardado,
  ]);

  const nombresEspecies = (especies ?? []).map((e) => e.nombre);
  const nombresRazas = razasDisponibles.map((r) => r.nombre);

  return (
    <>
      <input
        type="checkbox"
        id="modal-registrar-mascota"
        className="modal-toggle"
        onChange={(e) => {
          if (!e.target.checked) resetForm();
        }}
      />
      <div className="modal" role="dialog">
        <div className="modal-box max-w-2xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-[#263238]">
              Registrar Nueva Mascota
            </h3>
            <label htmlFor="modal-registrar-mascota" className="cursor-pointer">
              <X className="w-5 h-5" />
            </label>
          </div>

          {error && (
            <div className="alert alert-error mb-4 text-sm">{error}</div>
          )}

          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              handleGuardar();
            }}
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">
                  <span className="label-text">Nombre de la Mascota</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  placeholder="Ej: Max"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
              </div>
              <ComboBox
                value={especieSeleccionada?.nombre ?? ""}
                onChange={(nombreEspecie) => {
                  const encontrada =
                    (especies ?? []).find((e) => e.nombre === nombreEspecie) ??
                    null;
                  setEspecieSeleccionada(encontrada);
                }}
                options={nombresEspecies}
                placeholder="Seleccionar especie..."
                label="Especie"
                allowCustom={false}
              />
              <ComboBox
                value={razaNombre}
                onChange={(nombre) => {
                  setRazaNombre(nombre);
                  const encontrada =
                    razasDisponibles.find((r) => r.nombre === nombre) ?? null;
                  setRazaSeleccionada(encontrada);
                }}
                options={nombresRazas}
                placeholder={
                  !especieSeleccionada
                    ? "Primero selecciona una especie"
                    : loadingRazas
                      ? "Cargando razas..."
                      : "Seleccionar raza..."
                }
                label="Raza"
                allowCustom={false}
              />
              <div>
                <label className="label">
                  <span className="label-text">Edad (años)</span>
                </label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  className="input input-bordered w-full"
                  placeholder="3"
                  value={edad}
                  onChange={(e) =>
                    setEdad(e.target.value === "" ? "" : Number(e.target.value))
                  }
                />
              </div>
              <div className="col-span-2">
                <ComboBox
                  value={
                    clientesActivos.find((c) => c.userID === clienteId)
                      ?.nombre || ""
                  }
                  onChange={(nombreCompleto) => {
                    const cliente = clientesActivos.find(
                      (c) => c.nombre === nombreCompleto,
                    );
                    setClienteId(cliente?.userID || "");
                  }}
                  options={clientesActivos.map((c) => c.nombre)}
                  placeholder="Seleccionar o buscar cliente..."
                  label="Cliente (Dueño)"
                  allowCustom={false}
                />
              </div>
            </div>
            <div className="modal-action">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={guardando}
              >
                {guardando ? "Guardando..." : "Guardar"}
              </button>
              <label htmlFor="modal-registrar-mascota" className="btn">
                Cancelar
              </label>
            </div>
          </form>
        </div>
      </div>
    </>
  );
});

ModalRegistrarMascota.displayName = "ModalRegistrarMascota";

export default ModalRegistrarMascota;
