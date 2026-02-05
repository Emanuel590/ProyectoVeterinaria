import { useState } from "react";
import { X } from "lucide-react";
import { useHistorialClinico } from "../hooks/useHistorialClinico";

interface Props {
  mascotaId: string;
  mascotaNombre: string;
  onGuardado: () => void;
}

const ModalHistorialClinico = ({ mascotaId, mascotaNombre, onGuardado }: Props) => {
  const { crear, loading } = useHistorialClinico();
  
  const [formData, setFormData] = useState({
    tipo: "",
    fecha: new Date().toISOString().split('T')[0],
    diagnostico: "",
    tratamiento: "",
    peso: "",
    temperatura: "",
    observaciones: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.tipo || !formData.fecha || !formData.diagnostico) {
      alert("Por favor complete todos los campos obligatorios");
      return;
    }

    // IDs de prueba (en el futuro vendrán del contexto de autenticación)
    const empleadoID = "550E8400-E29B-41D4-A716-446655440000"; // ID de prueba
    const servicioID = 1; // ID de prueba

    const historialData = {
      mascotaId: mascotaId,
      tipo: formData.tipo,
      fecha: formData.fecha,
      diagnostico: formData.diagnostico,
      tratamiento: formData.tratamiento || null,
      peso: formData.peso ? parseFloat(formData.peso) : null,
      temperatura: formData.temperatura ? parseFloat(formData.temperatura) : null,
      observaciones: formData.observaciones || null,
    };

    console.log('Enviando historial:', historialData);

    const exito = await crear(historialData, empleadoID, servicioID);

    if (exito) {
      alert("Historial clínico registrado exitosamente");
      const checkbox = document.getElementById("modal-historial-clinico") as HTMLInputElement;
      if (checkbox) checkbox.checked = false;
      
      // Resetear formulario
      setFormData({
        tipo: "",
        fecha: new Date().toISOString().split('T')[0],
        diagnostico: "",
        tratamiento: "",
        peso: "",
        temperatura: "",
        observaciones: "",
      });
      
      onGuardado();
    } else {
      alert("Error al registrar el historial clínico");
    }
  };

  const cerrarModal = () => {
    const checkbox = document.getElementById("modal-historial-clinico") as HTMLInputElement;
    if (checkbox) checkbox.checked = false;
  };

  return (
    <>
      <input type="checkbox" id="modal-historial-clinico" className="modal-toggle" />
      <div className="modal" role="dialog">
        <div className="modal-box max-w-2xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg">Registrar Historial Clínico - {mascotaNombre}</h3>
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
                  <span className="label-text">Tipo de Consulta *</span>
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
                placeholder="Describe el diagnóstico..."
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
                placeholder="Describe el tratamiento aplicado..."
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
                  placeholder="Ej: 25.5"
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
                  placeholder="Ej: 38.5"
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
                placeholder="Notas adicionales..."
              />
            </div>

            <div className="modal-action">
              <button
                type="button"
                onClick={cerrarModal}
                className="btn btn-ghost"
                disabled={loading}
              >
                Cancelar
              </button>
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Guardando...
                  </>
                ) : (
                  "Guardar Historial"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default ModalHistorialClinico;