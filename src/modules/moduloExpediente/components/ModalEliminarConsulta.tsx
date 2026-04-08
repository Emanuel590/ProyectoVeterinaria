import { useState } from "react";
import { X, AlertTriangle, Trash2, ShieldX } from "lucide-react";
import { expedienteService } from "../services/expediente.service";
import { useAuth } from "../../moduloLogin/components/AuthContext";
import type { ExpedienteHistorial } from "../types/expediente";
import axios from "axios";

interface Props {
    isOpen: boolean;
    onClose: () => void;
    historial: ExpedienteHistorial | null;
    onExito: () => void;
}

const ModalEliminarConsulta = ({ isOpen, onClose, historial, onExito }: Props) => {
    const { usuario } = useAuth();
    const [eliminando, setEliminando] = useState(false);
    const [error, setError] = useState("");

    // CA-3: Solo Veterinario (roleID 2) y Admin (roleID 1) pueden eliminar
    // Recepcionista no puede eliminar
    const esVeterinarioOAdmin = usuario?.roleID === 1 || usuario?.roleID === 2;

    const handleEliminar = async () => {
        if (!historial || !esVeterinarioOAdmin) return;
        try {
            setEliminando(true);
            await expedienteService.eliminar(historial.id);
            onExito();
            onClose();
        } catch (err) {
            setError(
                axios.isAxiosError(err) && err.response?.data?.message
                    ? err.response.data.message
                    : "Error al eliminar el registro."
            );
        } finally {
            setEliminando(false);
        }
    };

    if (!isOpen || !historial) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-base font-bold text-[#123553]">Eliminar Registro</h2>
                    <button type="button" onClick={onClose}
                        className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                        <X size={16} className="text-gray-600" />
                    </button>
                </div>

                {/* CA-3: Sin permiso para eliminar */}
                {!esVeterinarioOAdmin ? (
                    <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-4">
                        <ShieldX size={20} className="text-red-600 shrink-0 mt-0.5" />
                        <div>
                            <p className="text-sm font-semibold text-red-700">Sin permisos</p>
                            <p className="text-sm text-red-600 mt-1">
                                No tenés permisos para eliminar registros del historial clínico. Solo los veterinarios y administradores pueden realizar esta acción.
                            </p>
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-4">
                            <AlertTriangle size={18} className="text-red-600 shrink-0 mt-0.5" />
                            <div className="text-sm text-red-800">
                                <p className="font-semibold mb-1">¿Eliminar este registro permanentemente?</p>
                                <p>Fecha: <strong>{historial.fecha}</strong></p>
                                <p>Tipo: <strong>{historial.tipo}</strong></p>
                                <p className="mt-1 text-red-600">Esta acción no se puede deshacer.</p>
                            </div>
                        </div>

                        {error && (
                            <div className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                                {error}
                            </div>
                        )}

                        <div className="flex justify-end gap-3 pt-2">
                            <button type="button" onClick={onClose} disabled={eliminando}
                                className="px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
                                Cancelar
                            </button>
                            <button type="button" onClick={handleEliminar} disabled={eliminando}
                                className="px-5 py-2 rounded-xl bg-red-600 text-white text-sm font-medium hover:bg-red-700 disabled:opacity-60 flex items-center gap-2">
                                <Trash2 size={14} />
                                {eliminando ? "Eliminando..." : "Eliminar"}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default ModalEliminarConsulta;