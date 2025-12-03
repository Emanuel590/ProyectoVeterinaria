import {
  X,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  AlertTriangle,
} from "lucide-react";
import { useState } from "react";
import { cambiarContrasena } from "../services/empleadoService";
import type { CambioContrasena } from "../types/empleado";

interface ModalCambiarContrasenaProps {
  isOpen: boolean;
  onClose: () => void;
  empleadoId: string;
  empleadoNombre: string;
}

const ModalCambiarContrasena = ({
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
  const [mostrarActual, setMostrarActual] = useState(false);
  const [mostrarNueva, setMostrarNueva] = useState(false);
  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  // Validaciones en tiempo real
  const validarRobustez = (contrasena: string) => {
    const validaciones = {
      longitud: contrasena.length >= 8,
      mayuscula: /[A-Z]/.test(contrasena),
      minuscula: /[a-z]/.test(contrasena),
      numero: /[0-9]/.test(contrasena),
      especial: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(contrasena),
    };

    return validaciones;
  };

  const validaciones = validarRobustez(datos.contrasenaNueva);
  const contrasenaRobusta =
    validaciones.longitud && validaciones.mayuscula && validaciones.numero;

  const contrasenasCoinciden =
    datos.contrasenaNueva &&
    datos.confirmacionContrasena &&
    datos.contrasenaNueva === datos.confirmacionContrasena;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMensaje("");

    // Validación: contraseña actual
    if (!datos.contrasenaActual) {
      setError("Debe ingresar la contraseña actual");
      return;
    }

    // Validación: nueva contraseña
    if (!datos.contrasenaNueva) {
      setError("Debe ingresar una nueva contraseña");
      return;
    }

    // Validación: robustez
    if (!contrasenaRobusta) {
      setError(
        "La contraseña no cumple con los requisitos de robustez (mínimo 8 caracteres, mayúscula, número)"
      );
      return;
    }

    // Validación: coincidencia
    if (!contrasenasCoinciden) {
      setError("Las contraseñas no coinciden");
      return;
    }

    setGuardando(true);
    try {
      await cambiarContrasena(empleadoId, datos);
      setMensaje(
        "¡Contraseña actualizada exitosamente! Debe usar la nueva contraseña en el siguiente inicio de sesión."
      );

      // Limpiar formulario después de 2 segundos
      setTimeout(() => {
        setDatos({
          contrasenaActual: "",
          contrasenaNueva: "",
          confirmacionContrasena: "",
        });
        onClose();
      }, 2000);
    } catch (err) {
      if (err instanceof Error) {
        // Manejar error específico de contraseña actual incorrecta
        if (err.message.includes("Contraseña Actual es Incorrecta")) {
          setError("Contraseña Actual es Incorrecta");
        } else {
          setError(err.message);
        }
      } else {
        setError("Error al cambiar la contraseña");
      }
    } finally {
      setGuardando(false);
    }
  };

  const handleCancelar = () => {
    setDatos({
      contrasenaActual: "",
      contrasenaNueva: "",
      confirmacionContrasena: "",
    });
    setError("");
    setMensaje("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95">
        <div className="flex justify-between items-center p-6 border-b">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Cambiar Contraseña
            </h2>
            <p className="text-sm text-gray-500 mt-1">{empleadoNombre}</p>
          </div>
          <button
            onClick={handleCancelar}
            className="text-gray-400 hover:text-gray-600"
            aria-label="Cerrar"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {/* Mensaje de error */}
          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-start gap-2">
              <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Mensaje de éxito */}
          {mensaje && (
            <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span>{mensaje}</span>
            </div>
          )}

          <div className="space-y-4">
            {/* Contraseña Actual */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contraseña Actual <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={mostrarActual ? "text" : "password"}
                  value={datos.contrasenaActual}
                  onChange={(e) =>
                    setDatos({ ...datos, contrasenaActual: e.target.value })
                  }
                  className="w-full pl-10 pr-12 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ingrese su contraseña actual"
                  required
                />
                <button
                  type="button"
                  onClick={() => setMostrarActual(!mostrarActual)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {mostrarActual ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Nueva Contraseña */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nueva Contraseña <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={mostrarNueva ? "text" : "password"}
                  value={datos.contrasenaNueva}
                  onChange={(e) =>
                    setDatos({ ...datos, contrasenaNueva: e.target.value })
                  }
                  className={`w-full pl-10 pr-12 py-2 border rounded-lg focus:ring-2 focus:border-transparent ${
                    datos.contrasenaNueva
                      ? contrasenaRobusta
                        ? "border-green-500 focus:ring-green-500"
                        : "border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:ring-blue-500"
                  }`}
                  placeholder="Ingrese su nueva contraseña"
                  required
                />
                <button
                  type="button"
                  onClick={() => setMostrarNueva(!mostrarNueva)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {mostrarNueva ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>

              {/* Requisitos de robustez */}
              {datos.contrasenaNueva && (
                <div className="mt-2 space-y-1">
                  <p className="text-xs font-semibold text-gray-700">
                    Requisitos de contraseña:
                  </p>
                  <div className="flex items-center gap-2 text-xs">
                    {validaciones.longitud ? (
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500" />
                    )}
                    <span
                      className={
                        validaciones.longitud
                          ? "text-green-700"
                          : "text-red-700"
                      }
                    >
                      Mínimo 8 caracteres
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    {validaciones.mayuscula ? (
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500" />
                    )}
                    <span
                      className={
                        validaciones.mayuscula
                          ? "text-green-700"
                          : "text-red-700"
                      }
                    >
                      Al menos una mayúscula (A-Z)
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    {validaciones.numero ? (
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500" />
                    )}
                    <span
                      className={
                        validaciones.numero ? "text-green-700" : "text-red-700"
                      }
                    >
                      Al menos un número (0-9)
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    {validaciones.minuscula ? (
                      <CheckCircle2 className="w-4 h-4 text-gray-400" />
                    ) : (
                      <XCircle className="w-4 h-4 text-gray-400" />
                    )}
                    <span className="text-gray-600">
                      Al menos una minúscula (a-z) - opcional
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    {validaciones.especial ? (
                      <CheckCircle2 className="w-4 h-4 text-gray-400" />
                    ) : (
                      <XCircle className="w-4 h-4 text-gray-400" />
                    )}
                    <span className="text-gray-600">
                      Carácter especial (!@#$%...) - opcional
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Confirmar Contraseña */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirmar Nueva Contraseña{" "}
                <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={mostrarConfirmacion ? "text" : "password"}
                  value={datos.confirmacionContrasena}
                  onChange={(e) =>
                    setDatos({
                      ...datos,
                      confirmacionContrasena: e.target.value,
                    })
                  }
                  className={`w-full pl-10 pr-12 py-2 border rounded-lg focus:ring-2 focus:border-transparent ${
                    datos.confirmacionContrasena
                      ? contrasenasCoinciden
                        ? "border-green-500 focus:ring-green-500"
                        : "border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:ring-blue-500"
                  }`}
                  placeholder="Confirme su nueva contraseña"
                  required
                />
                <button
                  type="button"
                  onClick={() => setMostrarConfirmacion(!mostrarConfirmacion)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {mostrarConfirmacion ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
                {datos.confirmacionContrasena && (
                  <div className="absolute -right-8 top-1/2 transform -translate-y-1/2">
                    {contrasenasCoinciden ? (
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-500" />
                    )}
                  </div>
                )}
              </div>
              {datos.confirmacionContrasena && !contrasenasCoinciden && (
                <p className="mt-1 text-xs text-red-600">
                  Las contraseñas no coinciden
                </p>
              )}
            </div>
          </div>

          {/* Advertencia de seguridad */}
          <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 rounded-lg p-4">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-yellow-800">
                <p className="font-semibold mb-1">Importante:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>
                    La contraseña anterior dejará de funcionar inmediatamente
                  </li>
                  <li>
                    Deberá usar la nueva contraseña en el siguiente inicio de
                    sesión
                  </li>
                  <li>Guarde su contraseña en un lugar seguro</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Botones */}
          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={handleCancelar}
              disabled={guardando}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={
                guardando || !contrasenaRobusta || !contrasenasCoinciden
              }
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {guardando ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Guardando...
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  Cambiar Contraseña
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalCambiarContrasena;
