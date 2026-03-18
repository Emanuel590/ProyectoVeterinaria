import { memo, useState, useEffect, useCallback } from "react";
import { X } from "lucide-react";
import { toast } from "react-toastify";
import { vacunasService } from "../services/vacunas.service";
import { useTiposVacunas } from "../hooks/useVacunas";
import type { VacunaResponse } from "../types/vacunas";

interface Props {
  vacuna: VacunaResponse | null;
  onGuardado?: () => void;
}

const ModalEditarVacuna = memo(({ vacuna, onGuardado }: Props) => {
  const { tiposVacunas, loading: loadingTipos } = useTiposVacunas();

  const [tipoVacunaID, setTipoVacunaID] = useState<number>(0);
  const [fechaAplicacion, setFechaAplicacion] = useState("");
  const [diasProximaDosis, setDiasProximaDosis] = useState<number>(30);
  const [observaciones, setObservaciones] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Inicializar formulario con datos de la vacuna seleccionada
  useEffect(() => {
    if (!vacuna) return;
    setTipoVacunaID(vacuna.tipoVacunaID);
    setFechaAplicacion(vacuna.fechaAplicacion.split("T")[0]);
    setObservaciones(vacuna.observaciones ?? "");
    setError(null);
    // Calcular días aproximados entre fechaAplicacion y proximaAplicacion
    try {
      const aplicacion = new Date(vacuna.fechaAplicacion);
      const proxima = new Date(vacuna.proximaAplicacion);
      const dias = Math.round(
        (proxima.getTime() - aplicacion.getTime()) / (1000 * 60 * 60 * 24),
      );
      setDiasProximaDosis(dias > 0 ? dias : 30);
    } catch {
      setDiasProximaDosis(30);
    }
  }, [vacuna]);

  const cerrarModal = useCallback(() => {
    const el = document.getElementById(
      "modal-editar-vacuna",
    ) as HTMLInputElement | null;
    if (el) el.checked = false;
  }, []);

  const handleGuardar = useCallback(async () => {
    setError(null);
    if (!vacuna) return;
    if (!tipoVacunaID) {
      setError("Debes seleccionar un tipo de vacuna.");
      return;
    }
    if (!fechaAplicacion) {
      setError("La fecha de aplicación es requerida.");
      return;
    }
    if (diasProximaDosis < 1) {
      setError("Los días para próxima dosis deben ser al menos 1.");
      return;
    }

    try {
      setGuardando(true);
      await vacunasService.actualizar(vacuna.vacunaMascotaID, {
        tipoVacunaID,
        fechaAplicacion,
        diasParaProximaDosis: diasProximaDosis,
        observaciones: observaciones || undefined,
      });
      cerrarModal();
      onGuardado?.();
      setTimeout(() => toast.success("Vacuna actualizada exitosamente"), 150);
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ?? "Error al actualizar la vacuna.";
      setError(msg);
      toast.error(msg);
    } finally {
      setGuardando(false);
    }
  }, [
    vacuna,
    tipoVacunaID,
    fechaAplicacion,
    diasProximaDosis,
    observaciones,
    cerrarModal,
    onGuardado,
  ]);

  return (
    <>
      <input
        type="checkbox"
        id="modal-editar-vacuna"
        className="modal-toggle"
      />
      <div className="modal" role="dialog">
        <div className="modal-box max-w-xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-[#263238]">Editar Vacuna</h3>
            <label htmlFor="modal-editar-vacuna" className="cursor-pointer">
              <X className="w-5 h-5" />
            </label>
          </div>

          {vacuna && (
            <p className="text-sm text-gray-500 mb-4">
              Mascota:{" "}
              <span className="font-semibold">{vacuna.nombreMascota}</span>
            </p>
          )}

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
            {/* Tipo de vacuna */}
            <div>
              <label className="label">
                <span className="label-text">
                  Tipo de Vacuna / Desparasitación *
                </span>
              </label>
              <select
                className="select select-bordered w-full"
                value={tipoVacunaID}
                onChange={(e) => setTipoVacunaID(parseInt(e.target.value))}
                disabled={loadingTipos}
                required
              >
                <option value={0}>
                  {loadingTipos ? "Cargando..." : "Seleccionar tipo"}
                </option>
                {tiposVacunas.map((t) => (
                  <option key={t.tipoVacunaID} value={t.tipoVacunaID}>
                    {t.nombre}
                  </option>
                ))}
              </select>
            </div>

            {/* Fecha de aplicación */}
            <div>
              <label className="label">
                <span className="label-text">Fecha de Aplicación *</span>
              </label>
              <input
                type="date"
                className="input input-bordered w-full"
                value={fechaAplicacion}
                max={new Date().toISOString().split("T")[0]}
                onChange={(e) => setFechaAplicacion(e.target.value)}
                required
              />
            </div>

            {/* Días para próxima dosis */}
            <div>
              <label className="label">
                <span className="label-text">Días para próxima dosis *</span>
              </label>
              <input
                type="number"
                min={1}
                max={365}
                className="input input-bordered w-full"
                value={diasProximaDosis}
                onChange={(e) => setDiasProximaDosis(Number(e.target.value))}
                required
              />
            </div>

            {/* Observaciones */}
            <div>
              <label className="label">
                <span className="label-text">Observaciones (opcional)</span>
              </label>
              <textarea
                className="textarea textarea-bordered w-full"
                rows={3}
                value={observaciones}
                onChange={(e) => setObservaciones(e.target.value)}
                placeholder="Lote, reacciones, notas..."
              />
            </div>

            <div className="modal-action">
              <button
                type="submit"
                className="btn bg-emerald-600 hover:bg-emerald-700 text-white border-none"
                disabled={guardando}
              >
                {guardando ? "Guardando..." : "Guardar Cambios"}
              </button>
              <label
                htmlFor="modal-editar-vacuna"
                className="btn bg-red-500 hover:bg-red-600 text-white border-none"
              >
                Cancelar
              </label>
            </div>
          </form>
        </div>
      </div>
    </>
  );
});

ModalEditarVacuna.displayName = "ModalEditarVacuna";
export default ModalEditarVacuna;
