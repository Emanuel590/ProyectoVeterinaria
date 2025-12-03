import { X, Calendar, AlertTriangle, FileText } from "lucide-react";
import { useState } from "react";
import type { Incapacidad } from "../types/empleado";
import { registrarIncapacidad } from "../services/empleadoService";

interface ModalIncapacidadProps {
  isOpen: boolean;
  onClose: () => void;
  empleadoId: string;
  empleadoNombre: string;
  onExito: () => void;
}

const ModalIncapacidad = ({
  isOpen,
  onClose,
  empleadoId,
  empleadoNombre,
  onExito,
}: ModalIncapacidadProps) => {
  const [datos, setDatos] = useState({
    fechaInicio: "",
    fechaFin: "",
    motivo: "",
    observaciones: "",
    documento: "",
  });
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validaciones
    if (!datos.fechaInicio || !datos.fechaFin || !datos.motivo.trim()) {
      setError("Por favor complete todos los campos obligatorios");
      return;
    }

    // Validar que fecha fin sea posterior a fecha inicio
    const inicio = new Date(datos.fechaInicio);
    const fin = new Date(datos.fechaFin);

    if (fin < inicio) {
      setError("La fecha de fin debe ser posterior a la fecha de inicio");
      return;
    }

    // Validar que las fechas no sean en el pasado
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    if (inicio < hoy) {
      setError("La fecha de inicio no puede ser anterior al día de hoy");
      return;
    }

    setGuardando(true);
    try {
      const incapacidad: Incapacidad = {
        id: "",
        empleadoId,
        fechaInicio: datos.fechaInicio,
        fechaFin: datos.fechaFin,
        motivo: datos.motivo.trim(),
        observaciones: datos.observaciones.trim() || undefined,
        documento: datos.documento.trim() || undefined,
        estado: "Pendiente",
      };

      await registrarIncapacidad(incapacidad);
      onExito();
      onClose();

      // Limpiar formulario
      setDatos({
        fechaInicio: "",
        fechaFin: "",
        motivo: "",
        observaciones: "",
        documento: "",
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error al registrar la incapacidad"
      );
    } finally {
      setGuardando(false);
    }
  };

  const calcularDias = () => {
    if (datos.fechaInicio && datos.fechaFin) {
      const inicio = new Date(datos.fechaInicio);
      const fin = new Date(datos.fechaFin);
      const diferencia = fin.getTime() - inicio.getTime();
      const dias = Math.ceil(diferencia / (1000 * 60 * 60 * 24)) + 1;
      return dias > 0 ? dias : 0;
    }
    return 0;
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-6 border-b">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Registrar Incapacidad o Baja
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Empleado: {empleadoNombre}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
            aria-label="Cerrar"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-start gap-2">
              <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Advertencia importante */}
          <div className="mb-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-lg">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-yellow-800">
                <p className="font-semibold mb-1">Importante:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>
                    Al registrar la incapacidad, el estado del empleado cambiará
                    a "Baja Temporal"
                  </li>
                  <li>
                    No se podrán asignar nuevas citas durante el período de
                    incapacidad
                  </li>
                  <li>
                    Se bloqueará el acceso al sistema hasta que finalice la
                    incapacidad
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Fecha de inicio */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fecha de Inicio <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="date"
                  value={datos.fechaInicio}
                  onChange={(e) =>
                    setDatos({ ...datos, fechaInicio: e.target.value })
                  }
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            {/* Fecha de fin */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fecha de Fin <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="date"
                  value={datos.fechaFin}
                  onChange={(e) =>
                    setDatos({ ...datos, fechaFin: e.target.value })
                  }
                  min={
                    datos.fechaInicio || new Date().toISOString().split("T")[0]
                  }
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            {/* Duración calculada */}
            {calcularDias() > 0 && (
              <div className="md:col-span-2">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
                  <span className="text-blue-800 font-semibold">
                    Duración total: {calcularDias()} día
                    {calcularDias() !== 1 ? "s" : ""}
                  </span>
                </div>
              </div>
            )}

            {/* Motivo */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Motivo de la Incapacidad <span className="text-red-500">*</span>
              </label>
              <select
                value={datos.motivo}
                onChange={(e) => setDatos({ ...datos, motivo: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">-- Seleccione un motivo --</option>
                <option value="Enfermedad General">Enfermedad General</option>
                <option value="Accidente Laboral">Accidente Laboral</option>
                <option value="Accidente No Laboral">
                  Accidente No Laboral
                </option>
                <option value="Cirugía">Cirugía</option>
                <option value="Maternidad">Maternidad</option>
                <option value="Paternidad">Paternidad</option>
                <option value="Licencia Médica">Licencia Médica</option>
                <option value="Otro">Otro</option>
              </select>
            </div>

            {/* Documento médico */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Documento Médico (URL o referencia)
              </label>
              <div className="relative">
                <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={datos.documento}
                  onChange={(e) =>
                    setDatos({ ...datos, documento: e.target.value })
                  }
                  placeholder="https://ejemplo.com/documento.pdf o N° de referencia"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Opcional: URL del documento médico o número de referencia
              </p>
            </div>

            {/* Observaciones */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Observaciones
              </label>
              <textarea
                value={datos.observaciones}
                onChange={(e) =>
                  setDatos({ ...datos, observaciones: e.target.value })
                }
                rows={3}
                placeholder="Información adicional sobre la incapacidad..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Información adicional */}
          <div className="mt-6 bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h4 className="font-semibold text-gray-800 mb-2">
              ¿Qué sucede al registrar la incapacidad?
            </h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>
                  El empleado será marcado como "Baja Temporal" en el sistema
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>Se bloquearán nuevas asignaciones de turnos y citas</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>El Administrador será notificado automáticamente</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>
                  El estado se reactivará automáticamente al finalizar la fecha
                </span>
              </li>
            </ul>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              disabled={guardando}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={guardando}
              className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 flex items-center gap-2"
            >
              {guardando ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Registrando...
                </>
              ) : (
                <>
                  <AlertTriangle className="w-4 h-4" />
                  Registrar Incapacidad
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalIncapacidad;
