import { memo, useState, useEffect, useCallback } from "react";
import { X } from "lucide-react";
import { toast } from "react-toastify";
import { useFetch } from "../../../global/hooks/useFetch";
import type { Mascota } from "../types/mascota";
import ComboBox from "../../../global/components/ComboBox";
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
  mascota: Mascota | null;
  onGuardado?: () => void;
}

const ModalEditarMascota = memo(({ mascota, onGuardado }: Props) => {
  const { data: especies } = useFetch<EspecieResponse[]>("Mascotas/especies");

  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState<number | "">("");
  const [especieSeleccionada, setEspecieSeleccionada] =
    useState<EspecieResponse | null>(null);
  const [razasDisponibles, setRazasDisponibles] = useState<RazaResponse[]>([]);
  const [razaSeleccionada, setRazaSeleccionada] = useState<RazaResponse | null>(
    null,
  );
  const [razaNombre, setRazaNombre] = useState("");
  const [loadingRazas, setLoadingRazas] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Cuando cambia la mascota seleccionada, inicializar el formulario
  useEffect(() => {
    if (!mascota || !especies) return;
    setNombre(mascota.nombre);
    setEdad(mascota.edad);
    setError(null);

    // Pre-seleccionar especie
    const espEncontrada =
      especies.find((e) => e.especieID === mascota.especieID) ?? null;
    setEspecieSeleccionada(espEncontrada);
  }, [mascota, especies]);

  // Cargar razas cuando cambia la especie, y pre-seleccionar la raza correcta
  useEffect(() => {
    if (!especieSeleccionada) {
      setRazasDisponibles([]);
      setRazaSeleccionada(null);
      setRazaNombre("");
      return;
    }
    setLoadingRazas(true);
    fetch(
      `${import.meta.env.VITE_API_URL}/Mascotas/razas?especieID=${especieSeleccionada.especieID}`,
    )
      .then((r) => r.json())
      .then((data: RazaResponse[]) => {
        setRazasDisponibles(data);
        // Pre-seleccionar la raza actual si la especie coincide con la mascota
        if (mascota && mascota.especieID === especieSeleccionada.especieID) {
          const razaEncontrada =
            data.find((r) => r.razaID === mascota.razaID) ?? null;
          setRazaSeleccionada(razaEncontrada);
          setRazaNombre(razaEncontrada?.nombre ?? "");
        } else {
          setRazaSeleccionada(null);
          setRazaNombre("");
        }
      })
      .catch(() => setRazasDisponibles([]))
      .finally(() => setLoadingRazas(false));
  }, [especieSeleccionada]);

  const cerrarModal = useCallback(() => {
    const el = document.getElementById(
      "modal-editar-mascota",
    ) as HTMLInputElement | null;
    if (el) el.checked = false;
  }, []);

  const handleGuardar = useCallback(async () => {
    setError(null);
    if (!mascota) return;
    if (!nombre.trim()) {
      setError("El nombre es requerido.");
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
      await mascotasService.actualizar(mascota.id, {
        mascotaID: mascota.id,
        nombre: nombre.trim(),
        razaID: razaSeleccionada.razaID,
        edad: Number(edad),
        estadoID: mascota.estadoID,
      });
      cerrarModal();
      onGuardado?.();
      setTimeout(() => toast.success("Mascota actualizada exitosamente"), 150);
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ?? "Error al actualizar la mascota.";
      setError(msg);
    } finally {
      setGuardando(false);
    }
  }, [mascota, nombre, razaSeleccionada, edad, cerrarModal, onGuardado]);

  const nombresEspecies = (especies ?? []).map((e) => e.nombre);
  const nombresRazas = razasDisponibles.map((r) => r.nombre);

  return (
    <>
      <input
        type="checkbox"
        id="modal-editar-mascota"
        className="modal-toggle"
      />
      <div className="modal" role="dialog">
        <div className="modal-box max-w-2xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-[#263238]">Editar Mascota</h3>
            <label htmlFor="modal-editar-mascota" className="cursor-pointer">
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
                  <span className="label-text">Nombre</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered w-full"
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
                  value={edad}
                  onChange={(e) =>
                    setEdad(e.target.value === "" ? "" : Number(e.target.value))
                  }
                />
              </div>
              <div className="col-span-2">
                <label className="label">
                  <span className="label-text">Dueño</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered w-full bg-base-200"
                  value={mascota?.clienteNombre ?? ""}
                  disabled
                  title="El dueño no puede modificarse desde aquí"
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
              <label htmlFor="modal-editar-mascota" className="btn">
                Cancelar
              </label>
            </div>
          </form>
        </div>
      </div>
    </>
  );
});

ModalEditarMascota.displayName = "ModalEditarMascota";
export default ModalEditarMascota;
