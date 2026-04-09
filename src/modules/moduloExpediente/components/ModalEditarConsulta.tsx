import { useState, useEffect } from "react";
import { X, AlertTriangle, CheckCircle } from "lucide-react";
import { expedienteService } from "../services/expediente.service";
import { serviciosService } from "../../moduloMascotas/services/servicios.service";
import { useAuth } from "../../moduloLogin/components/AuthContext";
import type { ExpedienteHistorial } from "../types/expediente";
import axios from "axios";
import { useFetchID } from "../../../global/hooks/useFetchID";
import type { Empleado, EmpleadoID } from "../../moduloEmpleados/types/empleadoType";

interface Props {
    isOpen: boolean;
    onClose: () => void;
    historial: ExpedienteHistorial | null;
    empleadoID: string;
    onExito: () => void;
}

const ModalEditarConsulta = ({ isOpen, onClose, historial, empleadoID, onExito }: Props) => {
    const { usuario } = useAuth();
    const hoy = new Date().toISOString().split("T")[0];

    const [form, setForm] = useState({
        fecha: "",
        servicioID: "1",
        diagnostico: "",
        peso: "",
        temperatura: "",
    });
    const [servicios, setServicios] = useState<{ servicioID: number; nombre: string }[]>([]);
    const [guardando, setGuardando] = useState(false);
    const [error, setError] = useState("");
    const [exito, setExito] = useState(false);

    useEffect(() => {
        serviciosService.obtenerActivos().then(setServicios);
    }, []);

    useEffect(() => {
        if (historial) {
            setForm({
                fecha: historial.fecha || hoy,
                servicioID: String(historial.servicioID ?? "1"),
                diagnostico: historial.diagnostico || "",
                peso: historial.peso?.toString() || "",
                temperatura: historial.temperatura?.toString() || "",
            });
            setError("");
        }
    }, [historial]);

    const handleChange = (field: string, value: string) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        setError("");
    };
        const [usuarioAEmpleado, setUsuarioAEmpleado] = useState<EmpleadoID | null>(null);
        const {dataID : empleado} = useFetchID<EmpleadoID>('Empleados/obtenerEmpleadoID',usuario?.userID || "");
        useEffect(()=>{
            setUsuarioAEmpleado(empleado);
        },[empleado])   

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!historial) return;
        setError("");

        if (form.fecha > hoy) {
            return setError("La fecha no puede ser posterior al día de hoy.");
        }
        if (!form.diagnostico.trim()) {
            return setError("El diagnóstico es requerido.");
        }



        try {
            setGuardando(true);
            await expedienteService.actualizar(historial.id, {
                historialID: historial.id,
                mascotasID: historial.mascotaId,
                fechaConsulta: new Date(form.fecha + "T12:00:00").toISOString(),
                empleadoID: usuarioAEmpleado?.empleadoID || "",
                peso: form.peso ? parseFloat(form.peso) : 0,
                temperatura: form.temperatura ? parseFloat(form.temperatura) : 0,
                servicioID: parseInt(form.servicioID),
                observaciones: form.diagnostico.trim(),
                archivos: historial.archivos?.[0],
                estadoID: 1,
            });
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
                    : "Error al actualizar la consulta."
                    
            );
            
        } finally {
            setGuardando(false);
        }
    };

    if (!isOpen || !historial) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white">
                    <div>
                        <h2 className="text-base font-bold text-[#123553]">Editar Consulta</h2>
                        <p className="text-xs text-gray-500 mt-0.5">{historial.mascotaNombre}</p>
                    </div>
                    <button type="button" onClick={onClose}
                        className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                        <X size={16} className="text-gray-600" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
                    {exito && (
                        <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm">
                            <CheckCircle className="w-4 h-4 shrink-0" />
                            Consulta actualizada exitosamente.
                        </div>
                    )}
                    {error && (
                        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                            <AlertTriangle className="w-4 h-4 shrink-0" />
                            {error}
                        </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-600">Fecha *</label>
                            <input type="date" value={form.fecha} max={hoy}
                                onChange={(e) => handleChange("fecha", e.target.value)} required
                                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-gray-50" />
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-600">Servicio *</label>
                            <select value={form.servicioID}
                                onChange={(e) => handleChange("servicioID", e.target.value)}
                                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-gray-50">
                                {servicios.map((s) => (
                                    <option key={s.servicioID} value={s.servicioID}>{s.nombre}</option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-600">Peso (kg)</label>
                            <input type="number" step="0.01" min="0" value={form.peso}
                                onChange={(e) => handleChange("peso", e.target.value)}
                                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-gray-50" />
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-600">Temperatura (°C)</label>
                            <input type="number" step="0.1" min="0" value={form.temperatura}
                                onChange={(e) => handleChange("temperatura", e.target.value)}
                                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-gray-50" />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-600">Diagnóstico *</label>
                        <textarea value={form.diagnostico}
                            onChange={(e) => handleChange("diagnostico", e.target.value)}
                            rows={4} required
                            className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-gray-50 resize-none" />
                    </div>

                    <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
                        <button type="button" onClick={onClose} disabled={guardando}
                            className="px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
                            Cancelar
                        </button>
                        <button type="submit" disabled={guardando}
                            className="px-5 py-2 rounded-xl bg-[#30618C] text-white text-sm font-medium hover:bg-[#295579] disabled:opacity-60">
                            {guardando ? "Guardando..." : "Guardar Cambios"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ModalEditarConsulta;