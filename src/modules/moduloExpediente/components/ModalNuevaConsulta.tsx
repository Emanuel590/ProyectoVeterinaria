import { useState, useEffect } from "react";
import { X, AlertTriangle, CheckCircle, ImageIcon } from "lucide-react";
import { expedienteService } from "../services/expediente.service";
import { serviciosService } from "../../moduloMascotas/services/servicios.service";
import { uploadService } from "../../../global/services/upload.service";
import { useAuth } from "../../moduloLogin/components/AuthContext";
import axios from "axios";

interface Props {
    isOpen: boolean;
    onClose: () => void;
    mascotaId: string;
    mascotaNombre: string;
    empleadoID: string;
    onExito: () => void;
}

const ModalNuevaConsulta = ({ isOpen, onClose, mascotaId, mascotaNombre, onExito }: Props) => {
    const { usuario } = useAuth();
    const hoy = new Date().toISOString().split("T")[0];

    const [form, setForm] = useState({
        fecha: hoy,
        servicioID: "1",
        diagnostico: "",
        peso: "",
        temperatura: "",
    });
    const [imagen, setImagen] = useState<File | null>(null);
    const [previstaImagen, setPrevistaImagen] = useState<string | null>(null);
    const [servicios, setServicios] = useState<{ servicioID: number; nombre: string }[]>([]);
    const [guardando, setGuardando] = useState(false);
    const [error, setError] = useState("");
    const [exito, setExito] = useState(false);

    useEffect(() => {
        serviciosService.obtenerActivos().then(setServicios);
    }, []);

    const handleChange = (field: string, value: string) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        setError("");
    };

    const handleImagen = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        setImagen(file);
        if (file) {
            setPrevistaImagen(URL.createObjectURL(file));
        } else {
            setPrevistaImagen(null);
        }
    };

    const quitarImagen = () => {
        setImagen(null);
        if (previstaImagen) URL.revokeObjectURL(previstaImagen);
        setPrevistaImagen(null);
    };

    const validar = (): string | null => {
        if (form.fecha > hoy)
            return "La fecha de consulta no puede ser posterior al día de hoy.";
        if (!form.diagnostico.trim())
            return "El diagnóstico es requerido.";
        if (!form.servicioID)
            return "El tipo de servicio es requerido.";
        return null;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        const errorVal = validar();
        if (errorVal) return setError(errorVal);

        try {
            setGuardando(true);

            // Subir imagen si hay una seleccionada
            let imagenUrl: string | undefined;
            if (imagen) {
                imagenUrl = await uploadService.subirArchivo(imagen);
            }

            await expedienteService.crear({
                historialID: crypto.randomUUID(),
                mascotasID: mascotaId,
                fechaConsulta: new Date(form.fecha + "T12:00:00").toISOString(),
                empleadoID: usuario?.userID || "",
                peso: form.peso ? parseFloat(form.peso) : 0,
                temperatura: form.temperatura ? parseFloat(form.temperatura) : 0,
                servicioID: parseInt(form.servicioID),
                observaciones: form.diagnostico.trim(),
                archivos: imagenUrl,
                estadoID: 1,
            });

            setExito(true);
            setTimeout(() => {
                setExito(false);
                setForm({ fecha: hoy, servicioID: "1", diagnostico: "", peso: "", temperatura: "" });
                quitarImagen();
                onExito();
                onClose();
            }, 1500);
        } catch (err) {
            setError(
                axios.isAxiosError(err) && err.response?.data?.message
                    ? err.response.data.message
                    : "Error al guardar la consulta."
            );
        } finally {
            setGuardando(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">

                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
                    <div>
                        <h2 className="text-lg font-bold text-[#123553]">Nueva Consulta</h2>
                        <p className="text-xs text-gray-500 mt-0.5">Mascota: <strong>{mascotaNombre}</strong></p>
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
                            Consulta registrada exitosamente en el historial.
                        </div>
                    )}

                    {error && (
                        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                            <AlertTriangle className="w-4 h-4 shrink-0" />
                            {error}
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                        {/* Fecha */}
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-600">Fecha de Consulta *</label>
                            <input type="date" value={form.fecha} max={hoy}
                                onChange={(e) => handleChange("fecha", e.target.value)} required
                                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-gray-50" />
                            <p className="text-xs text-gray-400">No puede ser posterior a hoy</p>
                        </div>

                        {/* Servicio */}
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-600">Tipo de Servicio *</label>
                            <select value={form.servicioID}
                                onChange={(e) => handleChange("servicioID", e.target.value)} required
                                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-gray-50">
                                {servicios.map((s) => (
                                    <option key={s.servicioID} value={s.servicioID}>{s.nombre}</option>
                                ))}
                            </select>
                        </div>

                        {/* Peso */}
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-600">Peso (kg)</label>
                            <input type="number" step="0.01" min="0" value={form.peso}
                                onChange={(e) => handleChange("peso", e.target.value)}
                                placeholder="Ej: 4.5"
                                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-gray-50" />
                        </div>

                        {/* Temperatura */}
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-600">Temperatura (°C)</label>
                            <input type="number" step="0.1" min="0" value={form.temperatura}
                                onChange={(e) => handleChange("temperatura", e.target.value)}
                                placeholder="Ej: 38.5"
                                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-gray-50" />
                        </div>
                    </div>

                    {/* Diagnóstico */}
                    <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-600">Diagnóstico / Observaciones *</label>
                        <textarea value={form.diagnostico}
                            onChange={(e) => handleChange("diagnostico", e.target.value)}
                            rows={4} required placeholder="Descripción del diagnóstico y tratamiento..."
                            className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-gray-50 resize-none" />
                    </div>

                    {/* Foto de la mascota */}
                    <div className="space-y-2">
                        <label className="text-xs font-medium text-gray-600 flex items-center gap-1">
                            <ImageIcon size={13} /> Foto de la Mascota (opcional)
                        </label>
                        {previstaImagen ? (
                            <div className="relative rounded-xl overflow-hidden border border-gray-200">
                                <img src={previstaImagen} alt="Vista previa"
                                    className="w-full max-h-48 object-contain bg-gray-50" />
                                <button type="button" onClick={quitarImagen}
                                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600">
                                    <X size={13} />
                                </button>
                                <p className="text-xs text-center text-gray-400 py-1 bg-white">{imagen?.name}</p>
                            </div>
                        ) : (
                            <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center hover:border-[#3E7FB0] transition-colors">
                                <input type="file" accept=".jpg,.jpeg,.png,.gif,.webp"
                                    onChange={handleImagen}
                                    className="hidden" id="imagen-consulta" />
                                <label htmlFor="imagen-consulta" className="cursor-pointer">
                                    <ImageIcon size={24} className="mx-auto mb-1 text-gray-300" />
                                    <p className="text-xs text-gray-400">Clic para seleccionar imagen</p>
                                    <p className="text-xs text-gray-300 mt-0.5">JPG, PNG, GIF, WEBP</p>
                                </label>
                            </div>
                        )}
                    </div>

                    <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
                        <button type="button" onClick={onClose} disabled={guardando}
                            className="px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
                            Cancelar
                        </button>
                        <button type="submit" disabled={guardando}
                            className="px-5 py-2 rounded-xl bg-[#30618C] text-white text-sm font-medium hover:bg-[#295579] disabled:opacity-60">
                            {guardando ? "Guardando..." : "Guardar Consulta"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ModalNuevaConsulta;