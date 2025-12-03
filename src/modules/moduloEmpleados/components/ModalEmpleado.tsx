import { X, CheckCircle2, XCircle } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import type {
  Empleado,
  FormularioEmpleado,
  RolEmpleado,
} from "../types/empleado";

interface ModalEmpleadoProps {
  isOpen: boolean;
  onClose: () => void;
  onGuardar: (datos: FormularioEmpleado) => Promise<void>;
  empleado?: Empleado | null;
  titulo: string;
}

const ModalEmpleado = ({
  isOpen,
  onClose,
  onGuardar,
  empleado,
  titulo,
}: ModalEmpleadoProps) => {
  const [datos, setDatos] = useState<FormularioEmpleado>({
    nombre: "",
    apellidos: "",
    email: "",
    telefono: "+506 ",
    rol: "Recepcionista",
    especialidad: "",
    cedula: "",
  });
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");
  const [confirmClose, setConfirmClose] = useState(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  // Validaciones en vivo
  const validateNombre = (v: string) => {
    const trimmed = v.trim();
    const words = trimmed.split(/\s+/).filter(Boolean);
    return trimmed.length >= 3 && words.length <= 2;
  };
  const validateApellidos = (v: string) => {
    const trimmed = v.trim();
    const words = trimmed.split(/\s+/).filter(Boolean);
    return trimmed.length >= 3 && words.length <= 2;
  };
  const validateEmail = (v: string) => {
    const trimmed = v.trim();
    // Formato básico: debe incluir @ y algo antes/después
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  };
  // Teléfono: manejar código de país y longitud por país
  const parseTelefono = (v: string) => {
    const trimmed = v.trim();
    // Separar código +NNN y resto
    const match = trimmed.match(/^(\+\d{1,3})\s*(.*)$/);
    const country = match ? match[1] : "+506";
    const rest = match ? match[2] : trimmed.replace(/^\+/, "");
    // Solo dígitos para el número local (sin guiones ni espacios)
    const digits = rest.replace(/\D/g, "");
    return { country, digits };
  };

  const telefonoReglas: Record<string, number> = {
    "+506": 8, // Costa Rica
    "+52": 10, // México ejemplo
    "+1": 10, // EEUU/Canadá ejemplo
    "+34": 9, // España ejemplo
  };

  const validateTelefono = (v: string) => {
    const { country, digits } = parseTelefono(v);
    const requiredLen = telefonoReglas[country] ?? 8; // por defecto 8
    return digits.length === requiredLen;
  };

  const nombreOk = validateNombre(datos.nombre);
  const apellidosOk = validateApellidos(datos.apellidos);
  const emailOk = validateEmail(datos.email);
  const telefonoOk = validateTelefono(datos.telefono);

  useEffect(() => {
    if (empleado) {
      setDatos({
        nombre: empleado.nombre,
        apellidos: empleado.apellidos,
        email: empleado.email,
        telefono: empleado.telefono,
        rol: empleado.rol,
        especialidad: empleado.especialidad || "",
        cedula: empleado.cedula || "",
      });
    } else {
      setDatos({
        nombre: "",
        apellidos: "",
        email: "",
        telefono: "+506 ",
        rol: "Recepcionista",
        especialidad: "",
        cedula: "",
      });
    }
    setError("");
  }, [empleado, isOpen]);

  // Capturar ESC para confirmar cierre
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setConfirmClose(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen]);

  // Resetear el estado de confirmación al abrir/cerrar el modal
  useEffect(() => {
    if (isOpen) {
      // Al abrir un nuevo modal, no debe mostrar la advertencia
      setConfirmClose(false);
    } else {
      // Al cerrar, limpiar también por seguridad
      setConfirmClose(false);
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validaciones
    if (
      !datos.nombre.trim() ||
      !datos.apellidos.trim() ||
      !datos.email.trim() ||
      !datos.telefono.trim()
    ) {
      setError("Todos los campos obligatorios deben estar completos");
      return;
    }

    setGuardando(true);
    try {
      await onGuardar(datos);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al guardar");
    } finally {
      setGuardando(false);
    }
  };

  if (!isOpen) return null;

  const roles: RolEmpleado[] = [
    "Administrador",
    "Veterinario",
    "Recepcionista",
    "Asistente",
  ];

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === overlayRef.current) {
      setConfirmClose(true);
    }
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={handleOverlayClick}
    >
      <div
        className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">{titulo}</h2>
          <button
            onClick={() => setConfirmClose(true)}
            className="text-gray-400 hover:text-gray-600"
            aria-label="Cerrar"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Nombre */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={datos.nombre}
                onChange={(e) => setDatos({ ...datos, nombre: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent border transition-colors ${
                  datos.nombre.length === 0
                    ? "border-gray-300"
                    : nombreOk
                    ? "border-green-500"
                    : "border-red-500"
                }`}
                required
              />
              {datos.nombre.length > 0 && (
                <div className="mt-1 flex items-center gap-2 text-sm">
                  {nombreOk ? (
                    <span className="text-green-600 flex items-center">
                      <CheckCircle2 className="w-4 h-4 mr-1" /> Correcto
                    </span>
                  ) : (
                    <span className="text-red-600 flex items-center">
                      <XCircle className="w-4 h-4 mr-1" /> Máx. 2 palabras y 3+
                      letras
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Apellidos */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Apellidos <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={datos.apellidos}
                onChange={(e) =>
                  setDatos({ ...datos, apellidos: e.target.value })
                }
                className={`w-full px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent border transition-colors ${
                  datos.apellidos.length === 0
                    ? "border-gray-300"
                    : apellidosOk
                    ? "border-green-500"
                    : "border-red-500"
                }`}
                required
              />
              {datos.apellidos.length > 0 && (
                <div className="mt-1 flex items-center gap-2 text-sm">
                  {apellidosOk ? (
                    <span className="text-green-600 flex items-center">
                      <CheckCircle2 className="w-4 h-4 mr-1" /> Correcto
                    </span>
                  ) : (
                    <span className="text-red-600 flex items-center">
                      <XCircle className="w-4 h-4 mr-1" /> Máx. 2 palabras y 3+
                      letras
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={datos.email}
                onChange={(e) => setDatos({ ...datos, email: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent border transition-colors ${
                  datos.email.length === 0
                    ? "border-gray-300"
                    : emailOk
                    ? "border-green-500"
                    : "border-red-500"
                }`}
                required
              />
              {datos.email.length > 0 && (
                <div className="mt-1 flex items-center gap-2 text-sm">
                  {emailOk ? (
                    <span className="text-green-600 flex items-center">
                      <CheckCircle2 className="w-4 h-4 mr-1" /> Correcto
                    </span>
                  ) : (
                    <span className="text-red-600 flex items-center">
                      <XCircle className="w-4 h-4 mr-1" /> Debe incluir @ y
                      dominio
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Teléfono */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Teléfono <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                value={datos.telefono}
                onChange={(e) => {
                  // Forzar formato: "+CCC " seguido de solo dígitos
                  let val = e.target.value;
                  // Si empieza con + y código, mantener
                  const m = val.match(/^(\+\d{1,3})\s*(.*)$/);
                  const country = m ? m[1] : "+506";
                  const digits = (m ? m[2] : val).replace(/\D/g, "");
                  setDatos({ ...datos, telefono: `${country} ${digits}` });
                }}
                className={`w-full px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent border transition-colors ${
                  datos.telefono.trim().length === 0
                    ? "border-gray-300"
                    : telefonoOk
                    ? "border-green-500"
                    : "border-red-500"
                }`}
                placeholder="+506 8 dígitos"
                required
              />
              {datos.telefono.trim().length > 0 && (
                <div className="mt-1 flex items-center gap-2 text-sm">
                  {telefonoOk ? (
                    <span className="text-green-600 flex items-center">
                      <CheckCircle2 className="w-4 h-4 mr-1" /> Correcto
                    </span>
                  ) : (
                    <span className="text-red-600 flex items-center">
                      <XCircle className="w-4 h-4 mr-1" /> Longitud inválida
                      para el país
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Rol */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rol <span className="text-red-500">*</span>
              </label>
              <select
                value={datos.rol}
                onChange={(e) =>
                  setDatos({ ...datos, rol: e.target.value as RolEmpleado })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                {roles.map((rol) => (
                  <option key={rol} value={rol}>
                    {rol}
                  </option>
                ))}
              </select>
            </div>

            {/* Campos especiales para Veterinario */}
            {datos.rol === "Veterinario" && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Especialidad
                  </label>
                  <input
                    type="text"
                    value={datos.especialidad}
                    onChange={(e) =>
                      setDatos({ ...datos, especialidad: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cédula Profesional
                  </label>
                  <input
                    type="text"
                    value={datos.cedula}
                    onChange={(e) =>
                      setDatos({ ...datos, cedula: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </>
            )}

            {/* Eliminado: Dirección y Observaciones */}
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={() => setConfirmClose(true)}
              disabled={guardando}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={guardando}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {guardando ? "Guardando..." : "Guardar"}
            </button>
          </div>
        </form>

        {confirmClose && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40" />
            <div className="relative w-full max-w-md rounded-xl bg-white p-5 shadow-xl animate-in fade-in zoom-in-95">
              <h3 className="text-lg font-semibold">
                ¿Desea cerrar el formulario?
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Se perderán los cambios no guardados.
              </p>
              <div className="mt-4 flex justify-end gap-2">
                <button className="btn" onClick={() => setConfirmClose(false)}>
                  Continuar editando
                </button>
                <button className="btn btn-error" onClick={onClose}>
                  Descartar y cerrar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ModalEmpleado;
