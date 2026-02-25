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

  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  };



  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={empleado ? "Editar Empleado" : "Nuevo Empleado"}
      size="lg"
    >
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Nombre</legend>
                                <input className="input w-full rounded-2xl" type="text" name="nombre"   />
                                <span className="label">Requerido</span>
                            </fieldset>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Primer Apellido</legend>
                                <input className="input w-full rounded-2xl" type="text" name="primerApellido"   />
                                <span className="label">Requerido</span>
                            </fieldset>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Segundo Apellido</legend>
                                <input className="input w-full rounded-2xl" type="text" name="segundoApellido"  />
                                <span className="label">Requerido</span>
                            </fieldset>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Correo</legend>
                                <input className="input w-full rounded-2xl" type="email" name="correo"   />
                                <span className="label">Requerido - @ .</span>
                            </fieldset>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Fecha de Nacimiento</legend>
                                <input className="input w-full rounded-2xl" type="datetime-local" name="fecha"  required />
                                <span className="label">Requerido - mayor de 18 años</span>
                            </fieldset>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Telefono</legend>
                                <input className="input w-full rounded-2xl" type="number" name="telefono"  />
                                <span className="label">Requerido - 8 caracteres</span>
                            </fieldset>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Contraseña</legend>
                                <input className="input w-full rounded-2xl" type="password" name="contrasenaHASH"   />
                                <span className="label">Requerido - 8 caracteres</span>
                            </fieldset>
                        </div>

                        <div className="text-center mt-6">
                            <button type="submit" className="btn bg-[#73B2D9] rounded-2xl">
                                Guardar Cliente
                            </button>
                        </div>
                    </form>
    </Modal>
  );
};

export default ModalEmpleado;
