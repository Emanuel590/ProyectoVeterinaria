import { useState } from "react";
import { Calendar, Clock, AlertTriangle, CheckCircle, X } from "lucide-react";
import { agregarHorario } from "../services/horario.Service";
import type { TipoTurno } from "../types/horarioType";

interface Props {
    isOpen: boolean;
    onClose: () => void;
    empleadoId: string;
    empleadoNombre: string;
    onExito: () => void;
}

const TIPOS: TipoTurno[] = ["Mañana", "Tarde", "Noche", "Completo"];

// Genera todas las fechas entre fechaInicio y fechaFin inclusive
const generarFechas = (inicio: string, fin: string): string[] => {
    const fechas: string[] = [];
    const actual = new Date(inicio + "T12:00:00");
    const limite = new Date(fin + "T12:00:00");
    while (actual <= limite) {
        fechas.push(actual.toISOString().split("T")[0]);
        actual.setDate(actual.getDate() + 1);
    }
    return fechas;
};

const ModalAgregarHorario = ({ isOpen, onClose, empleadoId, empleadoNombre, onExito }: Props) => {
    const [modoRango, setModoRango] = useState(false);
    const [datos, setDatos] = useState({
        fecha: "",
        fechaInicio: "",
        fechaFin: "",
        horaInicio: "",
        horaFin: "",
        tipo: "Mañana" as TipoTurno,
        descripcion: "",
    });
    const [guardando, setGuardando] = useState(false);
    const [error, setError] = useState("");
    const [exito, setExito] = useState(false);
    const [diasAgregados, setDiasAgregados] = useState(0);

    const handleChange = (field: string, value: string) => {
        setDatos((prev) => ({ ...prev, [field]: value }));
        setError("");
    };

    const validar = (): string | null => {
        if (!datos.horaInicio) return "La hora de inicio es requerida.";
        if (!datos.horaFin) return "La hora de fin es requerida.";
        if (datos.horaFin <= datos.horaInicio) return "La hora de fin debe ser posterior a la hora de inicio.";
        if (modoRango) {
            if (!datos.fechaInicio) return "La fecha de inicio es requerida.";
            if (!datos.fechaFin) return "La fecha de fin es requerida.";
            if (datos.fechaFin < datos.fechaInicio) return "La fecha de fin debe ser posterior o igual a la fecha de inicio.";
        } else {
            if (!datos.fecha) return "La fecha es requerida.";
        }
        return null;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const errorVal = validar();
        if (errorVal) return setError(errorVal);

        try {
            setGuardando(true);
            const fechas = modoRango
                ? generarFechas(datos.fechaInicio, datos.fechaFin)
                : [datos.fecha];

            for (const fecha of fechas) {
                await agregarHorario({
                    empleadoID: empleadoId,
                    fecha,
                    horaInicio: datos.horaInicio,
                    horaFin: datos.horaFin,
                    tipo: datos.tipo,
                    descripcion: datos.descripcion.trim() || undefined,
                });
            }

            setDiasAgregados(fechas.length);
            setExito(true);
            setTimeout(() => {
                setExito(false);
                setDatos({ fecha: "", fechaInicio: "", fechaFin: "", horaInicio: "", horaFin: "", tipo: "Mañana", descripcion: "" });
                setDiasAgregados(0);
                onExito();
                onClose();
            }, 1500);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al agregar el horario");
        } finally {
            setGuardando(false);
        }
    };

    // Calcular días del rango para mostrar preview
    const diasRango = modoRango && datos.fechaInicio && datos.fechaFin && datos.fechaFin >= datos.fechaInicio
        ? generarFechas(datos.fechaInicio, datos.fechaFin).length
        : 0;

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <div>
                        <h2 className="text-lg font-bold text-[#123553]">Agregar Horario</h2>
                        <p className="text-xs text-gray-500 mt-0.5">{empleadoNombre}</p>
                    </div>
                    <button type="button" onClick={onClose}
                        className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                        <X size={16} className="text-gray-600" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="px-6 py-4 space-y-4">

                    {exito && (
                        <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-3 py-2 rounded-xl text-sm">
                            <CheckCircle className="w-4 h-4 shrink-0" />
                            {diasAgregados > 1
                                ? `${diasAgregados} turnos agregados exitosamente.`
                                : "Horario agregado exitosamente."}
                        </div>
                    )}
                    {error && (
                        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-xl text-sm">
                            <AlertTriangle className="w-4 h-4 shrink-0" />{error}
                        </div>
                    )}

                    {/* Toggle día único / rango */}
                    <div className="flex gap-2">
                        <button type="button"
                            onClick={() => setModoRango(false)}
                            className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-colors ${
                                !modoRango
                                    ? "bg-[#30618C] text-white border-[#30618C]"
                                    : "bg-white text-gray-600 border-gray-200 hover:border-[#30618C]"
                            }`}>
                            Día único
                        </button>
                        <button type="button"
                            onClick={() => setModoRango(true)}
                            className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-colors ${
                                modoRango
                                    ? "bg-[#30618C] text-white border-[#30618C]"
                                    : "bg-white text-gray-600 border-gray-200 hover:border-[#30618C]"
                            }`}>
                            Rango de fechas
                        </button>
                    </div>

                    {/* Fecha(s) */}
                    {!modoRango ? (
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-600">Fecha *</label>
                            <input type="date" required value={datos.fecha}
                                onChange={(e) => handleChange("fecha", e.target.value)}
                                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-gray-50" />
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-gray-600">Fecha inicio *</label>
                                <input type="date" value={datos.fechaInicio}
                                    onChange={(e) => handleChange("fechaInicio", e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-gray-50" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-gray-600">Fecha fin *</label>
                                <input type="date" value={datos.fechaFin} min={datos.fechaInicio}
                                    onChange={(e) => handleChange("fechaFin", e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-gray-50" />
                            </div>
                            {diasRango > 0 && (
                                <div className="col-span-2 bg-blue-50 border border-blue-200 rounded-xl px-3 py-2 text-xs text-blue-700 flex items-center gap-2">
                                    <Calendar size={13} />
                                    Se crearán <strong>{diasRango} turnos</strong> ({datos.fechaInicio} al {datos.fechaFin})
                                </div>
                            )}
                        </div>
                    )}

                    {/* Horas */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-600 flex items-center gap-1">
                                <Clock size={12} /> Hora inicio *
                            </label>
                            <input type="time" required value={datos.horaInicio}
                                onChange={(e) => handleChange("horaInicio", e.target.value)}
                                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-gray-50" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-gray-600 flex items-center gap-1">
                                <Clock size={12} /> Hora fin *
                            </label>
                            <input type="time" required value={datos.horaFin}
                                onChange={(e) => handleChange("horaFin", e.target.value)}
                                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-gray-50" />
                        </div>
                    </div>

                    {/* Tipo */}
                    <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-600">Tipo de turno</label>
                        <select value={datos.tipo} onChange={(e) => handleChange("tipo", e.target.value)}
                            className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-gray-50">
                            {TIPOS.map((t) => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>

                    {/* Descripción */}
                    <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-600">Descripción (opcional)</label>
                        <input type="text" value={datos.descripcion}
                            onChange={(e) => handleChange("descripcion", e.target.value)}
                            placeholder="Ej: Turno regular, Guardia..."
                            className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-gray-50" />
                    </div>

                    <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
                        <button type="button" onClick={onClose} disabled={guardando}
                            className="px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
                            Cancelar
                        </button>
                        <button type="submit" disabled={guardando}
                            className="px-5 py-2 rounded-xl bg-[#30618C] text-white text-sm font-medium hover:bg-[#295579] disabled:opacity-60">
                            {guardando
                                ? "Guardando..."
                                : modoRango && diasRango > 1
                                    ? `Agregar ${diasRango} turnos`
                                    : "Agregar Horario"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ModalAgregarHorario;