import { User, Mail, Phone, MapPin, Briefcase } from "lucide-react";
import { useState } from "react";
import Modal from "../../../global/components/Modal";
import Button from "../../../global/components/Button";
import { FormField, SelectField } from "../../../global/components/FormFields";
import type { Empleado, FormularioEmpleado } from "../types/empleado";

interface ModalEmpleadoProps {
  isOpen: boolean;
  onClose: () => void;
  onGuardar: (empleado: FormularioEmpleado) => Promise<void>;
  empleado?: Empleado;
}

const ROLES = ["Veterinario", "Asistente", "Recepcionista", "Administrador"];
const ESPECIALIDADES = [
  "Cirugía",
  "Medicina Interna",
  "Dermatología",
  "Cardiología",
  "Oftalmología",
  "General",
];
const validators = {
  nombre: (v: string) =>
    v.trim().length >= 3 && v.trim().split(/\s+/).length <= 2,
  email: (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
  telefono: (v: string) => v.replace(/\D/g, "").length === 8,
};

export const ModalEmpleado = ({
  isOpen,
  onClose,
  onGuardar,
  empleado,
}: ModalEmpleadoProps) => {
  const [datos, setDatos] = useState<FormularioEmpleado>(() => ({
    nombre: empleado?.nombre || "",
    email: empleado?.email || "",
    telefono: empleado?.telefono || "",
    direccion: empleado?.direccion || "",
    rol: empleado?.rol || "Asistente",
    especialidad: empleado?.especialidad,
    contrasena: "",
  }));
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (field: keyof FormularioEmpleado, value: string) => {
    setDatos((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validators.nombre(datos.nombre))
      return setError(
        "El nombre debe tener al menos 3 caracteres y máximo 2 palabras"
      );
    if (!validators.email(datos.email))
      return setError("Correo electrónico inválido");
    if (!validators.telefono(datos.telefono))
      return setError("El teléfono debe tener exactamente 8 dígitos");
    if (!empleado && !datos.contrasena)
      return setError("La contraseña es obligatoria para nuevos empleados");
    try {
      setGuardando(true);
      await onGuardar(datos);
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error al guardar empleado"
      );
    } finally {
      setGuardando(false);
    }
  };

  const esVet = datos.rol === "Veterinario";
  const isValid =
    validators.nombre(datos.nombre) &&
    validators.email(datos.email) &&
    validators.telefono(datos.telefono) &&
    datos.direccion.trim() &&
    (empleado || datos.contrasena);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={empleado ? "Editar Empleado" : "Nuevo Empleado"}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}
        <FormField
          label="Nombre Completo"
          value={datos.nombre}
          onChange={(e) => handleChange("nombre", e.target.value)}
          placeholder="Ej: Juan Pérez"
          required
          icon={<User className="w-5 h-5" />}
          isValid={datos.nombre ? validators.nombre(datos.nombre) : undefined}
          error={
            datos.nombre && !validators.nombre(datos.nombre)
              ? "Mínimo 3 caracteres, máximo 2 palabras"
              : undefined
          }
        />
        <FormField
          label="Correo Electrónico"
          type="email"
          value={datos.email}
          onChange={(e) => handleChange("email", e.target.value)}
          placeholder="ejemplo@veterinaria.com"
          required
          icon={<Mail className="w-5 h-5" />}
          isValid={datos.email ? validators.email(datos.email) : undefined}
          error={
            datos.email && !validators.email(datos.email)
              ? "Correo inválido"
              : undefined
          }
        />
        <FormField
          label="Teléfono"
          type="tel"
          value={datos.telefono}
          onChange={(e) => handleChange("telefono", e.target.value)}
          placeholder="12345678"
          required
          icon={<Phone className="w-5 h-5" />}
          isValid={
            datos.telefono ? validators.telefono(datos.telefono) : undefined
          }
          error={
            datos.telefono && !validators.telefono(datos.telefono)
              ? "Debe tener 8 dígitos"
              : undefined
          }
        />
        <FormField
          label="Dirección"
          value={datos.direccion}
          onChange={(e) => handleChange("direccion", e.target.value)}
          placeholder="Dirección completa"
          required
          icon={<MapPin className="w-5 h-5" />}
        />
        <SelectField
          label="Rol"
          value={datos.rol}
          onChange={(e) => handleChange("rol", e.target.value)}
          options={ROLES}
          required
          icon={<Briefcase className="w-5 h-5" />}
        />
        {esVet && (
          <SelectField
            label="Especialidad"
            value={datos.especialidad || ""}
            onChange={(e) => handleChange("especialidad", e.target.value)}
            options={ESPECIALIDADES}
            required
          />
        )}
        {!empleado && (
          <FormField
            label="Contraseña Inicial"
            type="password"
            value={datos.contrasena || ""}
            onChange={(e) => handleChange("contrasena", e.target.value)}
            placeholder="Mínimo 8 caracteres"
            required
          />
        )}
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
            {guardando ? "Guardando..." : empleado ? "Actualizar" : "Registrar"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default ModalEmpleado;
