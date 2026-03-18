import { useState, useEffect } from "react";
import { X, FileText, Weight, Thermometer } from "lucide-react";
import { toast } from "react-toastify";
import type { HistorialClinico } from "../types/mascota";
import { useHistorialClinico } from "../hooks/useHistorialClinico";
import { useAuth } from "../../moduloLogin/components/AuthContext";

interface Props {
  historial: HistorialClinico | null;
  onActualizado: () => void;
}

const ModalEditarHistorial = ({ historial, onActualizado }: Props) => {
  const { actualizar, error: historialError } = useHistorialClinico();
  const { usuario } = useAuth();

  const [formData, setFormData] = useState({
    tipo: "",
    fecha: "",
    diagnostico: "",
    peso: "",
    temperatura: "",
  });

  useEffect(() => {
    if (historial) {
      setFormData({
        tipo: historial.tipo || "",
        fecha: historial.fecha || "",
        diagnostico: historial.diagnostico || "",
        peso: historial.peso?.toString() || "",
        temperatura: historial.temperatura?.toString() || "",
      });
    }
  }, [historial]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Verificar que el usuario tenga rol de admin (1) o empleado (2)
    if (!usuario || (usuario.roleID !== 1 && usuario.roleID !== 2)) {
      toast.error("No tienes permisos para editar el historial clínico.");
      return;
    }

    // Asegurarse que los campos requeridos no estén vacíos
    if (!formData.tipo || !formData.fecha || !formData.diagnostico) {
      toast.error("Por favor complete todos los campos obligatorios");
      return;
    }

    // Crear objeto con la estructura correcta del frontend
    // Siempre preservar los valores originales si no se editan
    const pesoNumerico = formData.peso
      ? parseFloat(formData.peso)
      : historial.peso;
    const temperaturaNumerico = formData.temperatura
      ? parseFloat(formData.temperatura)
      : historial.temperatura;

    const historialActualizado: Partial<HistorialClinico> = {
      id: historial.id,
      mascotaId: historial.mascotaId,
      fecha: formData.fecha || historial.fecha,
      tipo: formData.tipo as "Consulta" | "Tratamiento" | "Vacuna",
      diagnostico: formData.diagnostico || historial.diagnostico,
      observaciones: formData.diagnostico || historial.diagnostico,
      veterinario: historial.veterinario,
      peso: pesoNumerico,
      temperatura: temperaturaNumerico,
    };

    const empleadoID = usuario.userID;
    const servicioID =
      formData.tipo === "Vacuna" ? 2 : formData.tipo === "Tratamiento" ? 3 : 1;

    const exito = await actualizar(
      historial.id,
      historialActualizado,
      empleadoID,
      servicioID,
    );

    if (!exito) {
      if (historialError && historialError.toLowerCase().includes("empleado")) {
        toast.error(
          "Tu usuario no está registrado como empleado en el sistema. Contacta al administrador para que te agregue a la lista de empleados.",
        );
      }
      return;
    }

    if (exito) {
      const checkboxEditar = document.getElementById(
        "modal-editar-historial",
      ) as HTMLInputElement;
      if (checkboxEditar) checkboxEditar.checked = false;
      onActualizado();
      setTimeout(
        () => toast.success("Historial actualizado exitosamente"),
        200,
      );
    }
  };

  const cerrarModal = () => {
    const checkbox = document.getElementById(
      "modal-editar-historial",
    ) as HTMLInputElement;
    if (checkbox) checkbox.checked = false;
  };

  if (!historial) return null;

  return (
    <>
      <input
        type="checkbox"
        id="modal-editar-historial"
        className="modal-toggle"
      />
      <div className="modal modal-bottom sm:modal-middle">
        <div className="modal-box max-w-2xl bg-white">
          <label
            htmlFor="modal-editar-historial"
            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          >
            <X size={20} />
          </label>

          <div className="mb-6">
            <h3 className="text-2xl font-bold text-[#263238]">
              Editar Historial Clínico
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Modifica los datos del historial clínico
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Sección 1: Información Básica */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-gray-700 px-1">
                Información Básica
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label pb-2">
                    <span className="label-text font-semibold text-[#263238]">
                      Tipo *
                    </span>
                  </label>
                  <select
                    className="select select-bordered w-full border-gray-300 focus:border-blue-500 focus:outline-none bg-white"
                    value={formData.tipo}
                    onChange={(e) =>
                      setFormData({ ...formData, tipo: e.target.value })
                    }
                    required
                  >
                    <option value="">Seleccionar</option>
                    <option value="Consulta">Consulta</option>
                    <option value="Tratamiento">Tratamiento</option>
                    <option value="Vacuna">Vacuna</option>
                  </select>
                </div>

                <div className="form-control">
                  <label className="label pb-2">
                    <span className="label-text font-semibold text-[#263238]">
                      Fecha *
                    </span>
                  </label>
                  <input
                    type="date"
                    className="input input-bordered w-full border-gray-300 focus:border-blue-500 focus:outline-none"
                    value={formData.fecha}
                    onChange={(e) =>
                      setFormData({ ...formData, fecha: e.target.value })
                    }
                    required
                  />
                </div>
              </div>
            </div>

            {/* Sección 2: Información Clínica */}
            <div className="space-y-5">
              <h4 className="text-sm font-semibold text-gray-700 px-1">
                Información Clínica
              </h4>

              {/* Campo: Motivo de Consulta */}
              <div className="form-control">
                <div className="flex items-center gap-3 mb-3">
                  <FileText size={20} className="text-purple-600" />
                  <div>
                    <label className="label p-0">
                      <span className="label-text font-bold text-[#263238]">
                        Motivo de Consulta *
                      </span>
                    </label>
                    <p className="text-xs text-gray-500">
                      Diagnóstico y hallazgos clínicos
                    </p>
                  </div>
                </div>
                <textarea
                  className="textarea textarea-bordered w-full h-28 border-gray-300 focus:border-purple-500 focus:outline-none resize-none"
                  value={formData.diagnostico}
                  onChange={(e) =>
                    setFormData({ ...formData, diagnostico: e.target.value })
                  }
                  placeholder="Describe el diagnóstico, síntomas observados y hallazgos relevantes..."
                  required
                />
              </div>
            </div>

            {/* Sección 3: Signos Vitales */}
            <div className="space-y-5">
              <h4 className="text-sm font-semibold text-gray-700 px-1">
                Signos Vitales
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Peso */}
                <div className="form-control">
                  <div className="flex items-center gap-2 mb-3">
                    <Weight size={18} className="text-blue-600" />
                    <label className="label p-0">
                      <span className="label-text font-bold text-[#263238]">
                        Peso (kg)
                      </span>
                    </label>
                  </div>
                  <input
                    type="number"
                    step="0.1"
                    className="input input-bordered w-full border-gray-300 focus:border-blue-500 focus:outline-none"
                    value={formData.peso}
                    onChange={(e) =>
                      setFormData({ ...formData, peso: e.target.value })
                    }
                    placeholder="0.0"
                  />
                </div>

                {/* Temperatura */}
                <div className="form-control">
                  <div className="flex items-center gap-2 mb-3">
                    <Thermometer size={18} className="text-red-600" />
                    <label className="label p-0">
                      <span className="label-text font-bold text-[#263238]">
                        Temperatura (°C)
                      </span>
                    </label>
                  </div>
                  <input
                    type="number"
                    step="0.1"
                    className="input input-bordered w-full border-gray-300 focus:border-red-500 focus:outline-none"
                    value={formData.temperatura}
                    onChange={(e) =>
                      setFormData({ ...formData, temperatura: e.target.value })
                    }
                    placeholder="0.0"
                  />
                </div>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="modal-action flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={cerrarModal}
                className="btn btn-ghost hover:bg-gray-100"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="btn btn-primary bg-blue-600 hover:bg-blue-700 border-none"
              >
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
