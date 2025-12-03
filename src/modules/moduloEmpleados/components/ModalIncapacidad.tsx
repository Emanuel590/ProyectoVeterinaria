import { Calendar, AlertTriangle, FileText, Clock } from "lucide-react";
import { useState } from "react";
import Modal from "../../../global/components/Modal";
import Button from "../../../global/components/Button";
import {
  FormField,
  TextAreaField,
} from "../../../global/components/FormFields";
import { registrarIncapacidad } from "../services/empleadoService";
import type { Incapacidad } from "../types/empleado";

interface ModalIncapacidadProps {
  isOpen: boolean;
  onClose: () => void;
  empleadoId: string;
  empleadoNombre: string;
  onExito: () => void;
}

export const ModalIncapacidad = ({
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

  const handleChange = (field: string, value: string) => {
    setDatos((prev) => ({ ...prev, [field]: value }));
    setError("");
  };
  const calcularDias = () => {
    if (!datos.fechaInicio || !datos.fechaFin) return 0;
    const dias =
      Math.ceil(
        (new Date(datos.fechaFin).getTime() -
          new Date(datos.fechaInicio).getTime()) /
          (1000 * 60 * 60 * 24)
      ) + 1;
    return dias > 0 ? dias : 0;
  };
  const validarFechas = (): string | null => {
    if (!datos.fechaInicio || !datos.fechaFin) return null;
    const inicio = new Date(datos.fechaInicio);
    const fin = new Date(datos.fechaFin);
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    if (inicio < hoy)
      return "La fecha de inicio no puede ser anterior al día de hoy";
    if (fin < inicio)
      return "La fecha de fin debe ser posterior a la fecha de inicio";
    return null;
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!datos.fechaInicio || !datos.fechaFin || !datos.motivo.trim())
      return setError("Por favor complete todos los campos obligatorios");
    const errorFechas = validarFechas();
    if (errorFechas) return setError(errorFechas);
    try {
      setGuardando(true);
      await registrarIncapacidad({
        id: "",
        empleadoId,
        fechaInicio: datos.fechaInicio,
        fechaFin: datos.fechaFin,
        motivo: datos.motivo.trim(),
        observaciones: datos.observaciones.trim() || undefined,
        documento: datos.documento.trim() || undefined,
        estado: "Pendiente",
      });
      onExito();
      setDatos({
        fechaInicio: "",
        fechaFin: "",
        motivo: "",
        observaciones: "",
        documento: "",
      });
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error al registrar la incapacidad"
      );
    } finally {
      setGuardando(false);
    }
  };

  const dias = calcularDias();
  const isValid =
    datos.fechaInicio &&
    datos.fechaFin &&
    datos.motivo.trim() &&
    !validarFechas();

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Registrar Incapacidad o Baja"
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-center gap-2">
          <FileText className="w-5 h-5 text-blue-600" />
          <div>
            <p className="text-sm font-semibold text-blue-900">
              {empleadoNombre}
            </p>
            <p className="text-xs text-blue-700">
              Registro de incapacidad o baja temporal
            </p>
          </div>
        </div>
        <div className="bg-yellow-50 border-l-4 border-yellow-400 rounded-lg p-4">
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-yellow-800">
              <p className="font-semibold mb-1">Importante:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  Al registrar la incapacidad, el estado del empleado cambiará a
                  "Baja Temporal"
                </li>
                <li>
                  El empleado no aparecerá en los turnos durante este período
                </li>
                <li>Se notificará automáticamente al sistema de nómina</li>
              </ul>
            </div>
          </div>
        </div>
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm flex items-start gap-2">
            <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            label="Fecha de Inicio"
            type="date"
            value={datos.fechaInicio}
            onChange={(e) => handleChange("fechaInicio", e.target.value)}
            required
            icon={<Calendar className="w-5 h-5" />}
          />
          <FormField
            label="Fecha de Fin"
            type="date"
            value={datos.fechaFin}
            onChange={(e) => handleChange("fechaFin", e.target.value)}
            required
            icon={<Calendar className="w-5 h-5" />}
            isValid={datos.fechaFin ? !validarFechas() : undefined}
            error={validarFechas() || undefined}
          />
        </div>
        {dias > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600" />
            <p className="text-sm font-semibold text-blue-900">
              Duración: {dias} {dias === 1 ? "día" : "días"}
            </p>
          </div>
        )}
        <FormField
          label="Motivo"
          value={datos.motivo}
          onChange={(e) => handleChange("motivo", e.target.value)}
          placeholder="Ej: Enfermedad, Accidente laboral, Licencia médica"
          required
        />
        <TextAreaField
          label="Observaciones"
          value={datos.observaciones}
          onChange={(e) => handleChange("observaciones", e.target.value)}
          placeholder="Detalles adicionales (opcional)"
          rows={3}
        />
        <FormField
          label="Documento de Respaldo"
          value={datos.documento}
          onChange={(e) => handleChange("documento", e.target.value)}
          placeholder="URL o referencia del documento médico (opcional)"
          icon={<FileText className="w-5 h-5" />}
        />
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button variant="ghost" onClick={onClose} disabled={guardando}>
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="primary"
            loading={guardando}
            disabled={!isValid || guardando}
          >
            {guardando ? "Registrando..." : "Registrar Incapacidad"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default ModalIncapacidad;
