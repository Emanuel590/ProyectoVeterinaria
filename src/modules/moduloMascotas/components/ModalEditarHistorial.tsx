import { useState, useEffect } from "react";
import { X } from "lucide-react";
import type { HistorialClinico } from "../types/mascota";
import { useHistorialClinico } from "../hooks/useHistorialClinico";

interface Props {
  historial: HistorialClinico | null;
  onActualizado: () => void;
}

const ModalEditarHistorial = ({ historial, onActualizado }: Props) => {
  const { editar } = useHistorialClinico();
  
  const [formData, setFormData] = useState({
    tipo: "",
    fecha: "",
    diagnostico: "",
    tratamiento: "",
    peso: "",
    temperatura: "",
    observaciones: "",
  });

  useEffect(() => {
    if (historial) {
      setFormData({
        tipo: historial.tipo || "",
        fecha: historial.fecha || "",
        diagnostico: historial.diagnostico || "",
        tratamiento: historial.tratamiento || "",
        peso: historial.peso || "",
        temperatura: historial.temperatura || "",
        observaciones: historial.observaciones || "",
      });
    }
  }, [historial]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!historial) return;

    // Asegurarse que los campos requeridos no estén vacíos
    if (!formData.tipo || !formData.fecha || !formData.diagnostico) {
      alert("Por favor complete todos los campos obligatorios");
      return;
    }

    // Crear objeto con la estructura correcta del frontend
    const historialActualizado: Partial<HistorialClinico> = {
      id: historial.id,
      mascotaId: historial.mascotaId,
      fecha: formData.fecha,
      tipo: formData.tipo as "Consulta" | "Tratamiento" | "Vacuna",
      diagnostico: formData.diagnostico,
      veterinario: historial.veterinario,
      peso: formData.peso ? parseFloat(formData.peso) : undefined,
      temperatura: formData.temperatura ? parseFloat(formData.temperatura) : undefined,
      observaciones: formData.observaciones,
    };

    // EmpleadoID y ServicioID hardcodeados temporalmente (en el futuro vendrán del contexto)
    const empleadoID = "BC7EAB42-8CAF-41FB-8046-6D9882230FEC";
    const servicioID = formData.tipo === "Vacuna" ? 2 : formData.tipo === "Tratamiento" ? 3 : 1;

    const exito = await editar(historial.id, historialActualizado, empleadoID, servicioID);

    if (exito) {
      alert("Historial actualizado exitosamente");
      const checkbox = document.getElementById("modal-editar-historial") as HTMLInputElement;
      if (checkbox) checkbox.checked = false;
      onActualizado();
    } else {
      alert("Error al actualizar el historial");
    }
  };

  const cerrarModal = () => {
    const checkbox = document.getElementById("modal-editar-historial") as HTMLInputElement;
    if (checkbox) checkbox.checked = false;
  };

  if (!historial) return null;

  return (
    <>
      <input type="checkbox" id="modal-editar-historial" className="modal-toggle" />
      <div className="modal" role="dialog">
        <div className="modal-box max-w-2xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg">Editar Historial Clínico</h3>
            <button
              onClick={cerrarModal}
              className="btn btn-sm btn-circle btn-ghost"
              type="button"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Tipo *</span>
                </label>
                <select
                  className="select select-bordered w-full"
                  value={formData.tipo}
                  onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                  required
                >
                  <option value="">Seleccionar</option>
                  <option value="Consulta">Consulta</option>
                  <option value="Tratamiento">Tratamiento</option>
                  <option value="Vacuna">Vacuna</option>
                </select>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Fecha *</span>
                </label>
                <input
                  type="date"
                  className="input input-bordered w-full"
                  value={formData.fecha}
                  onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Diagnóstico *</span>
              </label>
              <textarea
                className="textarea textarea-bordered h-24"
                value={formData.diagnostico}
                onChange={(e) => setFormData({ ...formData, diagnostico: e.target.value })}
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Tratamiento</span>
              </label>
              <textarea
                className="textarea textarea-bordered h-24"
                value={formData.tratamiento}
                onChange={(e) => setFormData({ ...formData, tratamiento: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Peso (kg)</span>
                </label>
                <input
                  type="number"
                  step="0.1"
                  className="input input-bordered w-full"
                  value={formData.peso}
                  onChange={(e) => setFormData({ ...formData, peso: e.target.value })}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Temperatura (°C)</span>
                </label>
                <input
                  type="number"
                  step="0.1"
                  className="input input-bordered w-full"
                  value={formData.temperatura}
                  onChange={(e) => setFormData({ ...formData, temperatura: e.target.value })}
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Observaciones</span>
              </label>
              <textarea
                className="textarea textarea-bordered h-20"
                value={formData.observaciones}
                onChange={(e) => setFormData({ ...formData, observaciones: e.target.value })}
              />
            </div>

            <div className="modal-action">
              <button
                type="button"
                onClick={cerrarModal}
                className="btn btn-ghost"
              >
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary">
                Guardar Cambios
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default ModalEditarHistorial;