import { useState } from "react";
import { X, UserCheck, CheckCircle, AlertTriangle } from "lucide-react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

interface Props {
    isOpen: boolean;
    onClose: () => void;
    clienteID: string;
    clienteNombre: string;
    onExito: () => void;
}

const ModalPromoverCliente = ({ isOpen, onClose, clienteID, clienteNombre, onExito }: Props) => {
    const [procesando, setProcesando] = useState(false);
    const [exito, setExito] = useState(false);
    const [error, setError] = useState("");

    const handlePromover = async () => {
        setProcesando(true);
        setError("");
        try {
            await axios.put(`${API_URL}/Empleados/${clienteID}/promover`);
            setExito(true);
            setTimeout(() => {
                setExito(false);
                onExito();
                onClose();
            }, 1500);
        } catch (err) {
            setError(
                axios.isAxiosError(err) && err.response?.data?.message
                    ? err.response.data.message
                    : "Error al promover el usuario."
            );
        } finally {
            setProcesando(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm">
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center">
                            <UserCheck size={18} className="text-[#30618C]" />
                        </div>
                        <div>
                            <h2 className="text-base font-bold text-[#123553]">Promover a Empleado</h2>
                            <p className="text-xs text-gray-500">{clienteNombre}</p>
                        </div>
                    </div>
                    <button type="button" onClick={onClose}
                        className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                        <X size={16} className="text-gray-600" />
                    </button>
                </div>

                <div className="px-6 py-5 space-y-4">
                    {exito && (
                        <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm">
                            <CheckCircle size={16} className="shrink-0" />
                            {clienteNombre} fue promovido a empleado exitosamente.
                        </div>
                    )}
                    {error && (
                        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                            <AlertTriangle size={16} className="shrink-0" />
                            {error}
                        </div>
                    )}

                    {!exito && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                            <p className="text-sm text-yellow-800">
                                <strong>{clienteNombre}</strong> pasará de cliente a empleado y podrá acceder al panel de empleados.
                            </p>
                        </div>
                    )}
                </div>

                {!exito && (
                    <div className="px-6 pb-5 flex justify-end gap-3">
                        <button type="button" onClick={onClose} disabled={procesando}
                            className="px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
                            Cancelar
                        </button>
                        <button type="button" onClick={handlePromover} disabled={procesando}
                            className="px-5 py-2 rounded-xl bg-[#30618C] text-white text-sm font-medium hover:bg-[#295579] disabled:opacity-60 flex items-center gap-2">
                            {procesando && <span className="loading loading-spinner loading-xs" />}
                            <UserCheck size={15} />
                            {procesando ? "Promoviendo..." : "Promover"}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ModalPromoverCliente;