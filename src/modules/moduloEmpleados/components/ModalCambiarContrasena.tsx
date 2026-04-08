/*
import { Lock, Eye, EyeOff, CheckCircle2, XCircle } from "lucide-react";
import { useState } from "react";
import Modal from "../../../global/components/Modal";
import Button from "../../../global/components/Button";
import { FormField } from "../../../global/components/FormFields";
import { cambiarContrasena } from "../services/empleadoService";
import type { CambioContrasena } from "../types/empleado";

interface ModalCambiarContrasenaProps {
  isOpen: boolean;
  onClose: () => void;
  empleadoId: string;
  empleadoNombre: string;
}

const validarRobustez = (pwd: string) => ({
  longitud: pwd.length >= 8,
  mayuscula: /[A-Z]/.test(pwd),
  minuscula: /[a-z]/.test(pwd),
  numero: /[0-9]/.test(pwd),
  especial: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(pwd),
});
const ReglaPassword = ({
  valida,
  texto,
}: {
  valida: boolean;
  texto: string;
}) => (
  <div className="flex items-center gap-2">
    {valida ? (
      <CheckCircle2 className="w-4 h-4 text-green-500" />
    ) : (
      <XCircle className="w-4 h-4 text-gray-400" />
    )}
    <span className={`text-sm ${valida ? "text-green-700" : "text-gray-600"}`}>
      {texto}
    </span>
  </div>
);

export const ModalCambiarContrasena = ({
  isOpen,
  onClose,
  empleadoId,
  empleadoNombre,
}: ModalCambiarContrasenaProps) => {
  const [datos, setDatos] = useState<CambioContrasena>({
    contrasenaActual: "",
    contrasenaNueva: "",
    confirmacionContrasena: "",
  });
  const [mostrar, setMostrar] = useState({
    actual: false,
    nueva: false,
    confirmacion: false,
  });
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const reglas = validarRobustez(datos.contrasenaNueva);
  const passwordValida = Object.values(reglas).every(Boolean);
  const passwordsCoinciden =
    datos.contrasenaNueva === datos.confirmacionContrasena &&
    datos.contrasenaNueva.length > 0;

  const handleChange = (field: keyof CambioContrasena, value: string) => {
    setDatos((prev) => ({ ...prev, [field]: value }));
    setError("");
    setMensaje("");
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordValida)
      return setError(
        "La contraseña debe cumplir todos los requisitos de seguridad"
      );
    if (!passwordsCoinciden) return setError("Las contraseñas no coinciden");
    try {
      setGuardando(true);
      await cambiarContrasena(empleadoId, datos);
      setMensaje("Contraseña cambiada exitosamente");
      setTimeout(() => {
        setDatos({
          contrasenaActual: "",
          contrasenaNueva: "",
          confirmacionContrasena: "",
        });
        onClose();
      }, 2000);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error al cambiar contraseña"
      );
    } finally {
      setGuardando(false);
    }
  };

  const PasswordInput = ({
    field,
    label,
  }: {
    field: keyof typeof mostrar;
    label: string;
  }) => (
    <div className="relative">
      <FormField
        label={label}
        type={mostrar[field] ? "text" : "password"}
        value={
          datos[
            field === "actual"
              ? "contrasenaActual"
              : field === "nueva"
              ? "contrasenaNueva"
              : "confirmacionContrasena"
          ]
        }
        onChange={(e) =>
          handleChange(
            field === "actual"
              ? "contrasenaActual"
              : field === "nueva"
              ? "contrasenaNueva"
              : "confirmacionContrasena",
            e.target.value
          )
        }
        placeholder={`Ingrese ${label.toLowerCase()}`}
        required
        isValid={
          field === "confirmacion" && datos.confirmacionContrasena
            ? passwordsCoinciden
            : undefined
        }
        error={
          field === "confirmacion" &&
          datos.confirmacionContrasena &&
          !passwordsCoinciden
            ? "Las contraseñas no coinciden"
            : undefined
        }
      />
      <button
        type="button"
        onClick={() =>
          setMostrar((prev) => ({ ...prev, [field]: !prev[field] }))
        }
        className="absolute right-3 top-9 text-gray-500 hover:text-gray-700"
      >
        {mostrar[field] ? (
          <EyeOff className="w-5 h-5" />
        ) : (
          <Eye className="w-5 h-5" />
        )}
      </button>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Cambiar Contraseña"
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-center gap-2">
          <Lock className="w-5 h-5 text-blue-600" />
          <div>
            <p className="text-sm font-semibold text-blue-900">
              {empleadoNombre}
            </p>
            <p className="text-xs text-blue-700">Cambio de contraseña</p>
          </div>
        </div>
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}
        {mensaje && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
            {mensaje}
          </div>
        )}
        <PasswordInput field="actual" label="Contraseña Actual" />
        <PasswordInput field="nueva" label="Nueva Contraseña" />
        {datos.contrasenaNueva && (
          <div className="bg-gray-50 rounded-lg p-3 space-y-2">
            <p className="text-sm font-semibold text-gray-700 mb-2">
              Requisitos de seguridad:
            </p>
            <ReglaPassword
              valida={reglas.longitud}
              texto="Mínimo 8 caracteres"
            />
            <ReglaPassword
              valida={reglas.mayuscula}
              texto="Una letra mayúscula"
            />
            <ReglaPassword
              valida={reglas.minuscula}
              texto="Una letra minúscula"
            />
            <ReglaPassword valida={reglas.numero} texto="Un número" />
            <ReglaPassword
              valida={reglas.especial}
              texto="Un carácter especial (!@#$%)"
            />
          </div>
        )}
        <PasswordInput
          field="confirmacion"
          label="Confirmar Nueva Contraseña"
        />
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button variant="ghost" onClick={onClose} disabled={guardando}>
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="primary"
            isLoading={guardando}
            disabled={
              !datos.contrasenaActual ||
              !passwordValida ||
              !passwordsCoinciden ||
              guardando
            }
          >
            {guardando ? "Guardando..." : "Cambiar Contraseña"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default ModalCambiarContrasena;
*/