import { memo, useState, useMemo } from "react";
import { Calendar, FileText, Weight, Thermometer, User, Stethoscope, Edit, Trash2 } from "lucide-react";
import type { HistorialClinico } from "../types/mascota";
import { useHistorialClinico } from "../hooks/useHistorialClinico";

interface ModalDetalleHistorialProps {
  historial: HistorialClinico | null;
  historialesTodos?: HistorialClinico[];
  onActualizado?: () => void;
  onEditar?: (historial: HistorialClinico) => void;
  onEliminar?: (historial: HistorialClinico) => void;
  rolUsuario?: "Veterinario" | "Recepcionista"; // Hardcodeado por ahora
}

const ModalDetalleHistorial = memo(({ 
  historial, 
  historialesTodos = [],
  onActualizado,
  onEditar,
  onEliminar,
  rolUsuario = "Veterinario" // Por defecto es Veterinario
}: ModalDetalleHistorialProps) => {
  
  // Buscar el historial actualizado del array en lugar de usar la referencia vieja
  const historialActualizado = useMemo(() => {
    if (!historial) return null;
    if (historialesTodos.length === 0) {
      return historial;
    }
    
    const encontrado = historialesTodos.find(h => h.id === historial.id);
    return encontrado || historial;
  }, [historial, historialesTodos]);

  if (!historialActualizado) return null;

  // Permisos según rol
  const puedeEditar = rolUsuario === "Veterinario";
  const puedeEliminar = rolUsuario === "Veterinario";

  const handleEditar = () => {
    const checkbox = document.getElementById("modal-detalle-historial") as HTMLInputElement;
    if (checkbox) checkbox.checked = false;
    onEditar?.(historialActualizado);
  };

  const handleEliminar = () => {
    const checkbox = document.getElementById("modal-detalle-historial") as HTMLInputElement;
    if (checkbox) checkbox.checked = false;
    onEliminar?.(historialActualizado);
  };

  return (
    <>
      <input type="checkbox" id="modal-detalle-historial" className="modal-toggle" />
      <div className="modal modal-bottom sm:modal-middle">
        <div className="modal-box max-w-3xl">
          <h3 className="text-2xl font-bold text-[#263238] mb-4">
            Detalle del Historial Clínico
          </h3>
          <label
            htmlFor="modal-detalle-historial"
            className="btn btn-sm btn-circle absolute right-2 top-2"
          >
            ✕
          </label>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {/* Información General */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Calendar className="text-blue-600 mt-1" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Fecha de Consulta</p>
                  <p className="font-semibold">{historialActualizado.fecha}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FileText className="text-purple-600 mt-1" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Tipo de Consulta</p>
                  <p className="font-semibold">{historialActualizado.tipo}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <User className="text-green-600 mt-1" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Veterinario</p>
                  <p className="font-semibold">{historialActualizado.veterinario}</p>
                </div>
              </div>
            </div>

            {/* Signos Vitales */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Weight className="text-blue-600 mt-1" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Peso</p>
                  <p className="font-semibold">{historialActualizado.peso} kg</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Thermometer className="text-red-600 mt-1" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Temperatura</p>
                  <p className="font-semibold">{historialActualizado.temperatura}°C</p>
                </div>
              </div>
            </div>
          </div>

          {/* Diagnóstico */}
          <div className="mt-6">
            <div className="flex items-start gap-3">
              <Stethoscope className="text-indigo-600 mt-1" size={20} />
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-2">Diagnóstico</p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-800">{historialActualizado.diagnostico}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Acciones */}
          <div className="modal-action">
            <label htmlFor="modal-detalle-historial" className="btn btn-ghost">
              Cerrar
            </label>
            
            {puedeEditar && (
              <button
                onClick={handleEditar}
                className="btn btn-primary"
                title="Editar historial"
              >
                <Edit size={16} />
                Editar
              </button>
            )}

            {puedeEliminar ? (
              <button
                onClick={handleEliminar}
                className="btn btn-error"
                title="Eliminar historial"
              >
                <Trash2 size={16} />
                Eliminar
              </button>
            ) : (
              <button
                className="btn btn-error btn-disabled"
                title="No tiene permisos para eliminar"
                disabled
              >
                <Trash2 size={16} />
                Eliminar
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
});

ModalDetalleHistorial.displayName = "ModalDetalleHistorial";

export default ModalDetalleHistorial;