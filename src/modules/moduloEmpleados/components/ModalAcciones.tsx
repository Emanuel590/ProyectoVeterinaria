import { Calendar, ClockArrowDown, Key, X } from "lucide-react";

type Props = {
    idModal: string;
};

export const ModalAcciones = ({ idModal }: Props) => {
    return (
        <dialog id={idModal} className="modal">
            <div className="modal-box">
                <div className="flex justify-between">
                    <h3 className="font-bold text-lg mb-10">Acciones del Empleado</h3>
                    <form method="dialog">
                        <button className="btn rounded-2xl bg-red-500 text-white"><X /></button>
                    </form>
                </div>
                <div className="flex justify-between gap-2">
                    <button className="btn rounded-2xl border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white">
                        <Calendar className="w-4 h-4 hover:text-white" />
                        <span>Ver Horario</span>
                    </button>
                    <button className="btn rounded-2xl border-green-500 text-green-500 hover:bg-green-500 hover:text-white">
                        <ClockArrowDown className="w-4 h-4 hover:text-white" />
                        <span>Incapacidad</span>
                    </button>
                    <button className="btn rounded-2xl border-red-500 text-red-500 hover:bg-red-500 hover:text-white">
                        <Key className="w-4 h-4 hover:text-white" />
                        <span>Cambio Contraseña</span>
                    </button>
                </div>
                <div className="modal-action">

                </div>
            </div>
        </dialog>
    )
}
