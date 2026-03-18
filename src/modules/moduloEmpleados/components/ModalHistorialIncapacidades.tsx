import { useEffect, useState } from "react";
import { useFetchID } from "../../../global/hooks/useFetchID";
import type { IncapacidadResponse } from "../types/empleadoType";
import { Clock, Plus, X } from "lucide-react";
import Modal from "../../../global/components/Modal";
import { ModalIncapacidad } from "./ModalIncapacidad";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  empleadoId: string;
  empleadoNombre: string;
  onExitoRegistro: () => void;
};

const ModalHistorialIncapacidades = ({
  isOpen,
  onClose,
  empleadoId,
  empleadoNombre,
  onExitoRegistro,
}: Props) => {
  const [modalRegistrarAbierto, setModalRegistrarAbierto] = useState(false);

  const {
    dataID: incapacidades,
    loading,
    refetchID,
  } = useFetchID<IncapacidadResponse[]>("Incapacidades/empleado", empleadoId);

  useEffect(() => {
    if (!empleadoId || !isOpen) return;
    refetchID();
  }, [empleadoId, isOpen, refetchID]);

  const lista = incapacidades ?? [];

  const handleExitoRegistro = () => {
    setModalRegistrarAbierto(false);
    refetchID(); // Refresca el historial
    onExitoRegistro();
  };

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title="Incapacidades del Empleado"
        size="lg"
      >
        <div className="space-y-4">

          {/* Encabezado con nombre y botón registrar */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-800">{empleadoNombre}</p>
              <p className="text-xs text-gray-500">Historial de incapacidades registradas</p>
            </div>
            <button
              type="button"
              onClick={() => setModalRegistrarAbierto(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg
                bg-green-600 text-white text-sm font-medium
                hover:bg-green-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Nueva Incapacidad
            </button>
          </div>

          {/* Contenido */}
          <div className="bg-gray-50 rounded-lg p-4">
            {loading && (
              <div className="flex justify-center py-6">
                <span className="loading loading-spinner loading-md text-blue-500" />
              </div>
            )}

            {!loading && lista.length === 0 && (
              <div className="text-center py-8">
                <Clock className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                <p className="text-gray-500 text-sm">
                  Este empleado no tiene incapacidades registradas.
                </p>
              </div>
            )}

            {!loading && lista.length > 0 && (
              <div className="space-y-3">
                {lista.map((inc) => (
                  <div
                    key={inc.incapacitacionID}
                    className="border border-gray-200 rounded-lg p-4 bg-white"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-yellow-600 shrink-0" />
                      <span className="font-semibold text-gray-800 text-sm">
                        {inc.motivo}
                      </span>
                      <span className="ml-auto px-2 py-0.5 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                        {inc.estado}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                      <p>
                        <span className="font-semibold">Inicio:</span>{" "}
                        {new Date(inc.fechaInicio).toLocaleDateString("es-CR", {
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                      <p>
                        <span className="font-semibold">Fin:</span>{" "}
                        {new Date(inc.fechaFin).toLocaleDateString("es-CR", {
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                      <p>
                        <span className="font-semibold">Duración:</span>{" "}
                        {inc.totalDias} {inc.totalDias === 1 ? "día" : "días"}
                      </p>
                      {inc.observaciones && (
                        <p>
                          <span className="font-semibold">Observaciones:</span>{" "}
                          {inc.observaciones}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cerrar */}
          <div className="flex justify-end pt-2 border-t">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg
                border border-gray-300 text-gray-700 text-sm font-medium
                hover:bg-gray-50 transition-colors"
            >
              <X className="w-4 h-4" />
              Cerrar
            </button>
          </div>
        </div>
      </Modal>

      {/* Modal para registrar nueva incapacidad */}
      <ModalIncapacidad
        isOpen={modalRegistrarAbierto}
        onClose={() => setModalRegistrarAbierto(false)}
        empleadoId={empleadoId}
        empleadoNombre={empleadoNombre}
        onExito={handleExitoRegistro}
      />
    </>
  );
};

export default ModalHistorialIncapacidades;