import { X, Calendar, Stethoscope, Weight, Thermometer, FileText, User, ExternalLink } from "lucide-react";
import type { ExpedienteHistorial } from "../types/expediente";

interface Props {
    isOpen: boolean;
    onClose: () => void;
    historial: ExpedienteHistorial | null;
}

const getTipoColor = (tipo: string) => {
    if (tipo === "Vacuna")      return "bg-purple-100 text-purple-700 border-purple-200";
    if (tipo === "Tratamiento") return "bg-orange-100 text-orange-700 border-orange-200";
    return "bg-blue-100 text-blue-700 border-blue-200";
};

const getBorderColor = (tipo: string) => {
    if (tipo === "Vacuna")      return "border-purple-400";
    if (tipo === "Tratamiento") return "border-orange-400";
    return "border-blue-400";
};

const esUrl = (str: string) => str.startsWith("http://") || str.startsWith("https://");

const esImagen = (url: string) => /\.(jpg|jpeg|png|gif|webp)(\?.*)?$/i.test(url);

const ModalDetalleConsulta = ({ isOpen, onClose, historial }: Props) => {
    if (!isOpen || !historial) return null;

    const archivo = historial.archivos?.[0];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">

                {/* Header */}
                <div className={`border-l-4 ${getBorderColor(historial.tipo)} px-6 py-4 flex items-center justify-between`}>
                    <div className="flex items-center gap-3">
                        <Stethoscope size={20} className="text-[#30618C]" />
                        <div>
                            <div className="flex items-center gap-2">
                                <h2 className="text-base font-bold text-[#123553]">Detalle de Consulta</h2>
                                <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${getTipoColor(historial.tipo)}`}>
                                    {historial.tipo}
                                </span>
                            </div>
                            <p className="text-xs text-gray-500 mt-0.5">{historial.mascotaNombre}</p>
                        </div>
                    </div>
                    <button type="button" onClick={onClose}
                        className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center shrink-0">
                        <X size={16} className="text-gray-600" />
                    </button>
                </div>

                <div className="px-6 py-5 space-y-5">

                    {/* Fecha y Veterinario */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-start gap-3 bg-gray-50 rounded-xl p-3">
                            <Calendar size={16} className="text-[#30618C] mt-0.5 shrink-0" />
                            <div>
                                <p className="text-xs text-gray-400 mb-0.5">Fecha de consulta</p>
                                <p className="text-sm font-semibold text-[#123553]">{historial.fecha}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 bg-gray-50 rounded-xl p-3">
                            <User size={16} className="text-[#30618C] mt-0.5 shrink-0" />
                            <div>
                                <p className="text-xs text-gray-400 mb-0.5">Veterinario</p>
                                <p className="text-sm font-semibold text-[#123553]">
                                    {historial.veterinario !== "N/A" ? `Dr. ${historial.veterinario}` : "No asignado"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Servicio */}
                    {historial.nombreServicio && (
                        <div className="flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-xl p-3">
                            <Stethoscope size={16} className="text-blue-500 mt-0.5 shrink-0" />
                            <div>
                                <p className="text-xs text-gray-400 mb-0.5">Servicio</p>
                                <p className="text-sm font-semibold text-[#123553]">{historial.nombreServicio}</p>
                            </div>
                        </div>
                    )}

                    {/* Signos vitales */}
                    {(historial.peso || historial.temperatura) && (
                        <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Signos Vitales</p>
                            <div className="grid grid-cols-2 gap-3">
                                {historial.peso && historial.peso > 0 && (
                                    <div className="flex items-start gap-3 bg-green-50 border border-green-100 rounded-xl p-3">
                                        <Weight size={16} className="text-green-600 mt-0.5 shrink-0" />
                                        <div>
                                            <p className="text-xs text-gray-400 mb-0.5">Peso</p>
                                            <p className="text-sm font-semibold text-[#123553]">{historial.peso} kg</p>
                                        </div>
                                    </div>
                                )}
                                {historial.temperatura && historial.temperatura > 0 && (
                                    <div className="flex items-start gap-3 bg-orange-50 border border-orange-100 rounded-xl p-3">
                                        <Thermometer size={16} className="text-orange-500 mt-0.5 shrink-0" />
                                        <div>
                                            <p className="text-xs text-gray-400 mb-0.5">Temperatura</p>
                                            <p className="text-sm font-semibold text-[#123553]">{historial.temperatura} °C</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Diagnóstico */}
                    <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Diagnóstico / Observaciones</p>
                        <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
                            <div className="flex items-start gap-2">
                                <FileText size={15} className="text-[#30618C] mt-0.5 shrink-0" />
                                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                                    {historial.diagnostico || "Sin diagnóstico registrado"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Imagen de la mascota */}
                    {archivo && esUrl(archivo) && (
                        <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Foto de la Mascota</p>
                            {esImagen(archivo) ? (
                                <div className="rounded-xl overflow-hidden border border-gray-200">
                                    <img src={archivo} alt="Foto de la mascota"
                                        className="w-full max-h-64 object-contain bg-gray-50" />
                                </div>
                            ) : (
                                <a href={archivo} target="_blank" rel="noopener noreferrer"
                                    className="flex items-center gap-3 bg-blue-50 border border-blue-100 rounded-xl p-3 hover:bg-blue-100 transition-colors">
                                    <ExternalLink size={15} className="text-blue-500 shrink-0" />
                                    <span className="text-sm text-blue-700 font-medium">Abrir archivo</span>
                                </a>
                            )}
                        </div>
                    )}
                </div>

                <div className="px-6 pb-5 flex justify-end">
                    <button type="button" onClick={onClose}
                        className="px-5 py-2 rounded-xl bg-[#30618C] text-white text-sm font-medium hover:bg-[#295579]">
                        Cerrar
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ModalDetalleConsulta;