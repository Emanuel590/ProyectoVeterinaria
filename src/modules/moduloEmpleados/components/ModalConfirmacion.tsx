import { AlertTriangle, X } from "lucide-react";

// Codigo del componente ModalConfirmacion que se muestra una ventana modal para confirmar acciones del usuario al desactivar/activar empleados u otras operaciones críticas.

interface ModalConfirmacionProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  titulo: string;
  mensaje: string;
  textoConfirmar?: string;
  textoCancelar?: string;
  tipo?: "warning" | "danger" | "info";
}

const ModalConfirmacion = ({
  isOpen,
  onClose,
  onConfirm,
  titulo,
  mensaje,
  textoConfirmar = "Confirmar",
  textoCancelar = "Cancelar",
  tipo = "warning",
}: ModalConfirmacionProps) => {
  if (!isOpen) return null;

  const colores = {
    warning: {
      bg: "bg-yellow-50",
      border: "border-yellow-400",
      icon: "text-yellow-600",
      boton: "bg-yellow-600 hover:bg-yellow-700",
    },
    danger: {
      bg: "bg-red-50",
      border: "border-red-400",
      icon: "text-red-600",
      boton: "bg-red-600 hover:bg-red-700",
    },
    info: {
      bg: "bg-blue-50",
      border: "border-blue-400",
      icon: "text-blue-600",
      boton: "bg-blue-600 hover:bg-blue-700",
    },
  };

  const estilo = colores[tipo];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full animate-in fade-in zoom-in-95">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-bold text-gray-900">{titulo}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
            aria-label="Cerrar"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div
            className={`${estilo.bg} border-l-4 ${estilo.border} rounded-lg p-4`}
          >
            <div className="flex items-start gap-3">
              <AlertTriangle
                className={`w-6 h-6 ${estilo.icon} flex-shrink-0 mt-0.5`}
              />
              <p className="text-gray-700 whitespace-pre-line">{mensaje}</p>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 p-6 border-t bg-gray-50 rounded-b-xl">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
          >
            {textoCancelar}
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`px-6 py-2 ${estilo.boton} text-white rounded-lg transition-colors`}
          >
            {textoConfirmar}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalConfirmacion;
