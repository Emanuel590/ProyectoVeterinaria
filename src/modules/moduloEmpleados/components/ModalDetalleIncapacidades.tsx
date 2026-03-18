import { useEffect } from "react";
import { useFetchID } from "../../../global/hooks/useFetchID";
import type { IncapacidadResponse } from "../types/empleadoType";
import { Clock, X } from "lucide-react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  empleadoId: string;
  empleadoNombre: string;
};

const ModalDetalleIncapacidades = ({
  isOpen,
  onClose,
  empleadoId,
  empleadoNombre,
}: Props) => {
  const { dataID: incapacidades, loading, refetchID } = useFetchID<
    IncapacidadResponse[]
  >("Incapacidades/empleado", empleadoId);

  useEffect(() => {
    if (!empleadoId || !isOpen) return;
    refetchID();
  }, [empleadoId, isOpen, refetchID]);

  if (!isOpen) return null;

  const lista = incapacidades ?? [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[85vh] flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div>
            <h2 className="text-lg font-bold text-[#123553]">Historial de Incapacidades</h2>
            <p className="text-xs text-gray-500 mt-0.5">{empleadoNombre}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
          >
            <X size={16} className="text-gray-600" />
          </button>
        </div>

        {/* Contenido */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {loading && (
            <div className="flex justify-center py-8">
              <span className="loading loading-spinner loading-md text-blue-500" />
            </div>
          )}

          {!loading && lista.length === 0 && (
            <div className="text-center py-10">
              <Clock className="w-10 h-10 text-gray-200 mx-auto mb-2" />
              <p className="text-sm text-gray-400">
                Este empleado no tiene incapacidades registradas.
              </p>
            </div>
          )}

          {!loading && lista.length > 0 && (
            <div className="space-y-3">
              {lista.map((inc) => (
                <div
                  key={inc.incapacitacionID}
                  className="border border-gray-100 rounded-xl p-4 bg-gray-50"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-yellow-500 shrink-0" />
                    <span className="font-semibold text-sm text-gray-800">{inc.motivo}</span>
                    <span className="ml-auto px-2 py-0.5 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                      {inc.estado}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs text-gray-500">
                    <p>
                      <span className="font-medium text-gray-600">Inicio:</span>{" "}
                      {new Date(inc.fechaInicio).toLocaleDateString("es-CR", {
                        day: "2-digit", month: "long", year: "numeric",
                      })}
                    </p>
                    <p>
                      <span className="font-medium text-gray-600">Fin:</span>{" "}
                      {new Date(inc.fechaFin).toLocaleDateString("es-CR", {
                        day: "2-digit", month: "long", year: "numeric",
                      })}
                    </p>
                    <p>
                      <span className="font-medium text-gray-600">Duración:</span>{" "}
                      {inc.totalDias} {inc.totalDias === 1 ? "día" : "días"}
                    </p>
                    {inc.observaciones && (
                      <p>
                        <span className="font-medium text-gray-600">Observaciones:</span>{" "}
                        {inc.observaciones}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalDetalleIncapacidades;