import { Calendar, Clock, Key, X } from "lucide-react";
import { useState } from "react";
import ModalHistorialIncapacidades from "./ModalHistorialIncapacidades";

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
  onExitoIncapacidad,
}: Props) => {
  const [modalHistorialAbierto, setModalHistorialAbierto] = useState(false);

  const cerrarDialogo = () => {
    const dialog = document.getElementById(idModal) as HTMLDialogElement | null;
    dialog?.close();
  };

  const handleAbrirHistorial = () => {
    cerrarDialogo();
    setModalHistorialAbierto(true);
  };

  const handleExitoRegistro = () => {
    setModalHistorialAbierto(false);
    onExitoIncapacidad();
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
          <div className="flex justify-between gap-2">
            <button className="btn rounded-2xl border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white">
              <Calendar className="w-4 h-4" />
              <span>Ver Horario</span>
            </button>

            <button
              className="btn rounded-2xl border-green-500 text-green-500 hover:bg-green-500 hover:text-white"
              onClick={handleAbrirHistorial}
            >
              <Clock className="w-4 h-4" />
              <span>Incapacidad</span>
            </button>

            <button className="btn rounded-2xl border-red-500 text-red-500 hover:bg-red-500 hover:text-white">
              <Key className="w-4 h-4" />
              <span>Cambio Contraseña</span>
            </button>
          </div>
          <div className="modal-action"></div>
        </div>
      </dialog>

      {/* Modal de historial con opción de registrar */}
      <ModalHistorialIncapacidades
        isOpen={modalHistorialAbierto}
        onClose={() => setModalHistorialAbierto(false)}
        empleadoId={empleadoId}
        empleadoNombre={empleadoNombre}
        onExitoRegistro={handleExitoRegistro}
      />
    </>
  );
};