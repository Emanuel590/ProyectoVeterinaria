import { Calendar, Clock, X } from "lucide-react";
import { useState } from "react";
import ModalDetalleIncapacidades from "./ModalDetalleIncapacidades";

type Props = {
  idModal: string;
  empleadoId: string;
  empleadoNombre: string;
  onExitoIncapacidad: () => void;
};

export const ModalAcciones = ({
  idModal,
  empleadoId,
  empleadoNombre,
}: Props) => {
  const [modalDetalleAbierto, setModalDetalleAbierto] = useState(false);

  const cerrarDialogo = () => {
    const dialog = document.getElementById(idModal) as HTMLDialogElement | null;
    dialog?.close();
  };

  const handleAbrirDetalle = () => {
    cerrarDialogo();
    setModalDetalleAbierto(true);
  };

  return (
    <>
      <dialog id={idModal} className="modal">
        <div className="modal-box">
          <div className="flex justify-between">
            <h3 className="font-bold text-lg mb-10">Acciones del Empleado</h3>
            <form method="dialog">
              <button className="btn rounded-2xl bg-red-500 text-white">
                <X />
              </button>
            </form>
          </div>
          <div className="flex justify-center gap-4">
            <button className="btn rounded-2xl border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white">
              <Calendar className="w-4 h-4" />
              <span>Ver Horario</span>
            </button>

            <button
              className="btn rounded-2xl border-green-500 text-green-500 hover:bg-green-500 hover:text-white"
              onClick={handleAbrirDetalle}
            >
              <Clock className="w-4 h-4" />
              <span>Incapacidad</span>
            </button>
          </div>
          <div className="modal-action"></div>
        </div>
      </dialog>

      <ModalDetalleIncapacidades
        isOpen={modalDetalleAbierto}
        onClose={() => setModalDetalleAbierto(false)}
        empleadoId={empleadoId}
        empleadoNombre={empleadoNombre}
      />
    </>
  );
};