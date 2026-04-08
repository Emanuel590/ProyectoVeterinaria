import { useState, useEffect, useCallback } from "react";
import {
    FileText, Trash2, Upload, AlertTriangle, CheckCircle,
    X, ShieldX, ScrollText, FlaskConical, FileScan,
    FolderOpen, Eye, ExternalLink
} from "lucide-react";
import { toast } from "react-toastify";
import { expedienteDocumentoService } from "../services/expedienteDocumento.service";
import { uploadService } from "../../../global/services/upload.service";
import { useAuth } from "../../moduloLogin/components/AuthContext";
import type { ExpedienteDocumento, TipoDocumento } from "../types/expedienteDocumento";

const TIPOS_DOCUMENTO: TipoDocumento[] = [
    "Consentimiento Informado",
    "Resultado de Laboratorio",
    "Radiografía (RX)",
    "Otro",
];

const getTipoIcon = (tipo: string) => {
    if (tipo.includes("Consentimiento")) return <ScrollText size={16} className="text-blue-500" />;
    if (tipo.includes("Laboratorio"))    return <FlaskConical size={16} className="text-purple-500" />;
    if (tipo.includes("Radiografía"))    return <FileScan size={16} className="text-gray-600" />;
    return <FileText size={16} className="text-gray-400" />;
};

const getTipoBadge = (tipo: string) => {
    if (tipo.includes("Consentimiento")) return "bg-blue-50 text-blue-700 border-blue-200";
    if (tipo.includes("Laboratorio"))    return "bg-purple-50 text-purple-700 border-purple-200";
    if (tipo.includes("Radiografía"))    return "bg-gray-100 text-gray-700 border-gray-200";
    return "bg-gray-50 text-gray-600 border-gray-200";
};

const esUrl = (texto: string) =>
    texto.startsWith("http://") || texto.startsWith("https://");

interface Props {
    mascotaID: string;
    mascotaNombre: string;
    empleadoID: string;
}

const SeccionDocumentos = ({ mascotaID, empleadoID }: Props) => {
    const { usuario } = useAuth();
    const esVeterinarioOAdmin = usuario?.roleID === 1 || usuario?.roleID === 2;

    const [documentos, setDocumentos]   = useState<ExpedienteDocumento[]>([]);
    const [cargando, setCargando]       = useState(false);
    const [mostrarForm, setMostrarForm] = useState(false);

    const [tipo, setTipo]               = useState<TipoDocumento | "">("");
    const [descripcion, setDescripcion] = useState("");
    const [archivo, setArchivo]         = useState<File | null>(null);
    const [guardando, setGuardando]     = useState(false);
    const [errorForm, setErrorForm]     = useState("");
    const [exitoForm, setExitoForm]     = useState(false);

    const [docDetalle, setDocDetalle]     = useState<ExpedienteDocumento | null>(null);
    const [docAEliminar, setDocAEliminar] = useState<ExpedienteDocumento | null>(null);
    const [eliminando, setEliminando]     = useState(false);

    const cargar = useCallback(async () => {
        if (!mascotaID) return;
        setCargando(true);
        try {
            const data = await expedienteDocumentoService.obtenerPorMascota(mascotaID);
            setDocumentos(data);
        } catch {
            toast.error("Error al cargar los documentos");
        } finally {
            setCargando(false);
        }
    }, [mascotaID]);

    useEffect(() => { cargar(); }, [cargar]);

    const resetForm = () => {
        setTipo(""); setDescripcion(""); setArchivo(null);
        setErrorForm(""); setMostrarForm(false);
    };

    const handleGuardar = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorForm("");
        if (!tipo)    return setErrorForm("Seleccioná el tipo de documento.");
        if (!archivo) return setErrorForm("Seleccioná un archivo.");

        const ext = archivo.name.split(".").pop()?.toLowerCase() ?? "";
        const permitidas = ["jpg", "jpeg", "png", "gif", "webp", "pdf"];
        if (!permitidas.includes(ext))
            return setErrorForm("Solo se permiten imágenes (JPG, PNG, GIF, WEBP) o PDF.");

        try {
            setGuardando(true);
            const url = await uploadService.subirArchivo(archivo);
            await expedienteDocumentoService.agregar({
                mascotaID,
                tipoDocumento: tipo,
                descripcion: descripcion.trim() || undefined,
                archivo: url,
                subidoPor: empleadoID || undefined,
            });
            setExitoForm(true);
            setTimeout(() => { setExitoForm(false); resetForm(); cargar(); }, 1500);
        } catch {
            setErrorForm("Error al subir el archivo. Intentá de nuevo.");
        } finally {
            setGuardando(false);
        }
    };

    const handleEliminar = async () => {
        if (!docAEliminar) return;
        try {
            setEliminando(true);
            await expedienteDocumentoService.eliminar(docAEliminar.documentoID);
            toast.success("Documento eliminado");
            setDocAEliminar(null);
            cargar();
        } catch {
            toast.error("Error al eliminar el documento");
        } finally {
            setEliminando(false);
        }
    };

    return (
        <div className="space-y-4">

            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <FolderOpen size={16} className="text-[#30618C]" />
                    <span className="text-sm font-semibold text-[#123553]">Documentos del Expediente</span>
                    {documentos.length > 0 && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{documentos.length}</span>
                    )}
                </div>
                {esVeterinarioOAdmin && !mostrarForm && (
                    <button type="button" onClick={() => setMostrarForm(true)}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#30618C] text-white text-xs font-medium hover:bg-[#295579] transition-colors">
                        <Upload size={13} />
                        Subir Documento
                    </button>
                )}
            </div>

            {/* Formulario */}
            {mostrarForm && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-[#123553]">Subir nuevo documento</p>
                        <button type="button" onClick={resetForm}
                            className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50">
                            <X size={12} />
                        </button>
                    </div>

                    {exitoForm && (
                        <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-3 py-2 rounded-xl text-xs">
                            <CheckCircle size={13} /> Documento subido exitosamente.
                        </div>
                    )}
                    {errorForm && (
                        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-xl text-xs">
                            <AlertTriangle size={13} /> {errorForm}
                        </div>
                    )}

                    <form onSubmit={handleGuardar} className="space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-gray-600">Tipo de Documento *</label>
                                <select value={tipo} onChange={(e) => setTipo(e.target.value as TipoDocumento)}
                                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-white">
                                    <option value="">Seleccionar tipo...</option>
                                    {TIPOS_DOCUMENTO.map((t) => <option key={t} value={t}>{t}</option>)}
                                </select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-gray-600">Descripción</label>
                                <input type="text" value={descripcion}
                                    onChange={(e) => setDescripcion(e.target.value)}
                                    placeholder="Ej: Radiografía tórax 15 marzo"
                                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-white" />
                            </div>
                        </div>

                        {/* Dropzone — acepta imagen o PDF */}
                        <div className="border-2 border-dashed border-blue-300 rounded-xl p-4 text-center bg-white hover:border-[#30618C] transition-colors">
                            <input type="file" accept=".jpg,.jpeg,.png,.gif,.webp,.pdf"
                                onChange={(e) => setArchivo(e.target.files?.[0] ?? null)}
                                className="hidden" id="doc-upload" />
                            <label htmlFor="doc-upload" className="cursor-pointer">
                                {archivo ? (
                                    <div className="flex items-center justify-center gap-2 text-[#30618C]">
                                        <FileText size={15} />
                                        <span className="text-xs font-medium">{archivo.name}</span>
                                        <button type="button"
                                            onClick={(e) => { e.preventDefault(); setArchivo(null); }}
                                            className="text-red-400 hover:text-red-600">
                                            <X size={12} />
                                        </button>
                                    </div>
                                ) : (
                                    <div className="text-gray-400">
                                        <FileText size={20} className="mx-auto mb-1" />
                                        <p className="text-xs">Clic para seleccionar archivo</p>
                                        <p className="text-xs mt-0.5 text-gray-300">JPG, PNG, GIF, WEBP, PDF</p>
                                    </div>
                                )}
                            </label>
                        </div>

                        <div className="flex justify-end gap-2">
                            <button type="button" onClick={resetForm} disabled={guardando}
                                className="px-3 py-1.5 rounded-xl border border-gray-200 text-xs text-gray-600 hover:bg-gray-50">
                                Cancelar
                            </button>
                            <button type="submit" disabled={guardando}
                                className="px-4 py-1.5 rounded-xl bg-[#30618C] text-white text-xs font-medium hover:bg-[#295579] disabled:opacity-60 flex items-center gap-1">
                                <Upload size={12} />
                                {guardando ? "Subiendo..." : "Subir"}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Lista */}
            {cargando ? (
                <div className="flex justify-center py-8">
                    <span className="loading loading-spinner loading-md text-blue-500" />
                </div>
            ) : documentos.length === 0 ? (
                <div className="text-center py-10">
                    <FolderOpen size={40} className="mx-auto mb-3 text-gray-200" />
                    <p className="text-sm text-gray-500">Sin documentos en el expediente</p>
                    <p className="text-xs mt-1 text-gray-400">Subí radiografías, resultados, consentimientos u otros documentos</p>
                </div>
            ) : (
                <div className="space-y-2">
                    {documentos.map((doc) => (
                        <div key={doc.documentoID}
                            onClick={() => setDocDetalle(doc)}
                            className="flex items-center justify-between px-4 py-3 border border-gray-100 rounded-xl bg-gray-50 hover:bg-white hover:shadow-sm transition-all cursor-pointer">
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center shadow-sm shrink-0">
                                    {getTipoIcon(doc.tipoDocumento)}
                                </div>
                                <div className="min-w-0">
                                    <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${getTipoBadge(doc.tipoDocumento)}`}>
                                        {doc.tipoDocumento}
                                    </span>
                                    <p className="text-xs text-gray-500 mt-0.5 truncate">
                                        {doc.descripcion && <span className="mr-2">{doc.descripcion}</span>}
                                        <span className="text-gray-400">{doc.fechaSubida}</span>
                                        {doc.nombreEmpleado && <span className="text-gray-400"> · {doc.nombreEmpleado}</span>}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-1 shrink-0 ml-2">
                                <button type="button"
                                    onClick={(e) => { e.stopPropagation(); setDocDetalle(doc); }}
                                    className="p-2 rounded-lg text-blue-500 hover:bg-blue-50 transition-colors">
                                    <Eye size={14} />
                                </button>
                                {esVeterinarioOAdmin ? (
                                    <button type="button"
                                        onClick={(e) => { e.stopPropagation(); setDocAEliminar(doc); }}
                                        className="p-2 rounded-lg text-red-400 hover:bg-red-50 hover:text-red-600 transition-colors">
                                        <Trash2 size={14} />
                                    </button>
                                ) : (
                                    <button type="button" disabled className="p-2 rounded-lg text-gray-200 cursor-not-allowed">
                                        <ShieldX size={14} />
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal detalle */}
            {docDetalle && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center">
                                    {getTipoIcon(docDetalle.tipoDocumento)}
                                </div>
                                <div>
                                    <h2 className="text-base font-bold text-[#123553]">Detalle de Documento</h2>
                                    <p className="text-xs text-gray-500">{docDetalle.nombreMascota}</p>
                                </div>
                            </div>
                            <button type="button" onClick={() => setDocDetalle(null)}
                                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                                <X size={16} className="text-gray-600" />
                            </button>
                        </div>

                        <div className="px-6 py-5 space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-gray-50 rounded-xl p-3">
                                    <p className="text-xs text-gray-400 mb-1">Tipo</p>
                                    <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${getTipoBadge(docDetalle.tipoDocumento)}`}>
                                        {docDetalle.tipoDocumento}
                                    </span>
                                </div>
                                <div className="bg-gray-50 rounded-xl p-3">
                                    <p className="text-xs text-gray-400 mb-1">Fecha de subida</p>
                                    <p className="text-sm font-semibold text-[#123553]">{docDetalle.fechaSubida}</p>
                                </div>
                            </div>

                            {docDetalle.descripcion && (
                                <div className="bg-gray-50 rounded-xl p-3">
                                    <p className="text-xs text-gray-400 mb-1">Descripción</p>
                                    <p className="text-sm text-gray-700">{docDetalle.descripcion}</p>
                                </div>
                            )}

                            {docDetalle.nombreEmpleado && (
                                <div className="bg-gray-50 rounded-xl p-3">
                                    <p className="text-xs text-gray-400 mb-1">Subido por</p>
                                    <p className="text-sm font-semibold text-[#123553]">{docDetalle.nombreEmpleado}</p>
                                </div>
                            )}

                            {esUrl(docDetalle.archivo) && (
                                <div>
                                    <p className="text-xs text-gray-400 mb-2">Archivo</p>
                                    <a href={docDetalle.archivo} target="_blank" rel="noopener noreferrer"
                                        className="flex items-center gap-3 bg-blue-50 border border-blue-100 rounded-xl p-3 hover:bg-blue-100 transition-colors">
                                        <ExternalLink size={16} className="text-blue-500 shrink-0" />
                                        <span className="text-sm text-blue-700 font-medium">Abrir archivo en nueva pestaña</span>
                                    </a>
                                </div>
                            )}
                        </div>

                        <div className="px-6 pb-5 flex justify-end">
                            <button type="button" onClick={() => setDocDetalle(null)}
                                className="px-5 py-2 rounded-xl bg-[#30618C] text-white text-sm font-medium hover:bg-[#295579]">
                                Cerrar
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal eliminar */}
            {docAEliminar && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 space-y-4">
                        <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-4">
                            <AlertTriangle size={18} className="text-red-600 shrink-0 mt-0.5" />
                            <div className="text-sm text-red-800">
                                <p className="font-semibold mb-1">¿Eliminar este documento?</p>
                                <p>{docAEliminar.tipoDocumento}</p>
                                {docAEliminar.descripcion && <p className="text-xs mt-0.5">{docAEliminar.descripcion}</p>}
                                <p className="text-xs text-red-500 mt-1">Esta acción no se puede deshacer.</p>
                            </div>
                        </div>
                        <div className="flex justify-end gap-3">
                            <button type="button" onClick={() => setDocAEliminar(null)} disabled={eliminando}
                                className="px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
                                Cancelar
                            </button>
                            <button type="button" onClick={handleEliminar} disabled={eliminando}
                                className="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-medium hover:bg-red-700 disabled:opacity-60 flex items-center gap-2">
                                <Trash2 size={14} />
                                {eliminando ? "Eliminando..." : "Eliminar"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SeccionDocumentos;