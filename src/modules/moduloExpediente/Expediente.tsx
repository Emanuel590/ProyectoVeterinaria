import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
    ClipboardList, Plus, Search, Edit, Trash2,
    Filter, Paperclip, FolderOpen, Stethoscope
} from "lucide-react";
import { toast } from "react-toastify";
import Header from "../../layouts/dashBoardLayout/Header/Header";
import { useFetch } from "../../global/hooks/useFetch";
import { useAuth } from "../moduloLogin/components/AuthContext";
import ComboBox from "../../global/components/ComboBox";
import { expedienteService } from "./services/expediente.service";
import ModalNuevaConsulta from "./components/ModalNuevaConsulta";
import ModalEditarConsulta from "./components/ModalEditarConsulta";
import ModalEliminarConsulta from "./components/ModalEliminarConsulta";
import ModalDetalleConsulta from "./components/ModalDetalleConsulta";
import SeccionDocumentos from "./components/SeccionDocumentos";
import type { ExpedienteHistorial } from "./types/expediente";
import type { ClienteResponse } from "../moduloClientes/types/clientesinfo";
import type { MascotaID } from "../moduloMascotas/types/mascota";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;
const TIPOS = ["Todos", "Consulta", "Tratamiento", "Vacuna"] as const;
type TabActiva = "historial" | "documentos";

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

const Expediente = () => {
    const { usuario } = useAuth();
    const esVeterinarioOAdmin = usuario?.roleID === 1 || usuario?.roleID === 2;

    const { data: clientes } = useFetch<ClienteResponse[]>("Clientes");
    const [mascotas, setMascotas] = useState<MascotaID[]>([]);
    const [historiales, setHistoriales] = useState<ExpedienteHistorial[]>([]);
    const [empleadoID, setEmpleadoID] = useState("");

    const [clienteSeleccionado, setClienteSeleccionado] = useState("");
    const [mascotaSeleccionada, setMascotaSeleccionada] = useState("");
    const [filtroTipo, setFiltroTipo] = useState<string>("Todos");
    const [busqueda, setBusqueda] = useState("");
    const [cargando, setCargando] = useState(false);
    const [tabActiva, setTabActiva] = useState<TabActiva>("historial");

    // Modales
    const [modalNuevo, setModalNuevo] = useState(false);
    const [modalDetalle, setModalDetalle] = useState(false);
    const [modalEditar, setModalEditar] = useState(false);
    const [modalEliminar, setModalEliminar] = useState(false);
    const [historialSeleccionado, setHistorialSeleccionado] = useState<ExpedienteHistorial | null>(null);

    const clientesActivos = (clientes ?? []).filter((c) => c.estado === "Activo");

    // Obtener EmpleadoID del usuario logueado
    useEffect(() => {
        if (!usuario?.userID) return;
        axios.get(`${API_URL}/Empleados/obtenerEmpleadoID?userID=${usuario.userID}`)
            .then((res) => setEmpleadoID(res.data?.empleadoID ?? ""))
            .catch(() => setEmpleadoID(usuario.userID));
    }, [usuario?.userID]);

    // Cargar mascotas del cliente seleccionado
    useEffect(() => {
        if (!clienteSeleccionado) { setMascotas([]); setMascotaSeleccionada(""); return; }
        axios.get<MascotaID[]>(`${API_URL}/Mascotas/usuario/${clienteSeleccionado}`)
            .then((res) => setMascotas(Array.isArray(res.data) ? res.data : []))
            .catch(() => setMascotas([]));
        setMascotaSeleccionada("");
        setHistoriales([]);
    }, [clienteSeleccionado]);

    // Cargar historial de la mascota seleccionada
    const cargarHistoriales = useCallback(async () => {
        if (!mascotaSeleccionada) { setHistoriales([]); return; }
        setCargando(true);
        try {
            const data = await expedienteService.obtenerPorMascota(mascotaSeleccionada);
            setHistoriales(data);
        } catch {
            toast.error("Error al cargar el historial clínico");
            setHistoriales([]);
        } finally {
            setCargando(false);
        }
    }, [mascotaSeleccionada]);

    useEffect(() => { cargarHistoriales(); }, [cargarHistoriales]);

    const historialesFiltrados = historiales.filter((h) => {
        const cumpleTipo = filtroTipo === "Todos" || h.tipo === filtroTipo;
        const cumpleBusqueda = !busqueda ||
            h.diagnostico.toLowerCase().includes(busqueda.toLowerCase()) ||
            h.veterinario.toLowerCase().includes(busqueda.toLowerCase());
        return cumpleTipo && cumpleBusqueda;
    });

    const mascotaActual = mascotas.find((m) => m.mascotaID === mascotaSeleccionada);
    const mascotasActivas = mascotas.filter((m) => m.estadoID === 1);

    return (
        <div className="flex-1 overflow-auto relative z-10">
            <Header title="Gestión de Expediente" />

            <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8">
                <div className="mb-6">
                    <h1 className="font-bold tracking-tight text-[#263238] text-2xl sm:text-3xl">
                        Gestión de Expediente Clínico — Drs. Villalobos
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Historial médico y documentación administrativa de cada paciente
                    </p>
                </div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>

                    {/* Selector de cliente y mascota */}
                    <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 mb-6">
                        <h2 className="text-sm font-semibold text-[#123553] mb-4 flex items-center gap-2">
                            <Search size={16} className="text-[#30618C]" />
                            Seleccionar Paciente
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <ComboBox
                                value={clientesActivos.find((c) => c.userID === clienteSeleccionado)?.nombre || ""}
                                onChange={(nombre) => {
                                    const c = clientesActivos.find((x) => x.nombre === nombre);
                                    setClienteSeleccionado(c?.userID || "");
                                }}
                                options={clientesActivos.map((c) => c.nombre)}
                                placeholder="Seleccionar cliente..."
                                label="Cliente (Dueño)"
                                allowCustom={false}
                            />
                            <ComboBox
                                value={mascotasActivas.find((m) => m.mascotaID === mascotaSeleccionada)?.nombre || ""}
                                onChange={(nombre) => {
                                    const m = mascotasActivas.find((x) => x.nombre === nombre);
                                    setMascotaSeleccionada(m?.mascotaID || "");
                                }}
                                options={mascotasActivas.map((m) => m.nombre)}
                                placeholder={clienteSeleccionado ? "Seleccionar mascota..." : "Primero seleccione un cliente"}
                                label="Mascota"
                                allowCustom={false}
                                className={!clienteSeleccionado ? "opacity-50" : ""}
                            />
                        </div>

                        {/* Info mascota */}
                        {mascotaActual && (
                            <div className="flex items-center gap-4 bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 mt-4">
                                <Stethoscope size={18} className="text-blue-600 shrink-0" />
                                <div className="flex-1">
                                    <p className="text-sm font-semibold text-[#123553]">{mascotaActual.nombre}</p>
                                    <p className="text-xs text-gray-500">
                                        {mascotaActual.nombreEspecie} — {mascotaActual.nombreRaza} — {mascotaActual.edad} año(s)
                                    </p>
                                </div>
                                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full border border-blue-200">
                                    {mascotaActual.estado}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Panel principal con pestañas */}
                    {mascotaSeleccionada && (
                        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">

                            {/* Tabs */}
                            <div className="flex gap-2 border-b border-gray-200 mb-6">
                                <button type="button"
                                    onClick={() => setTabActiva("historial")}
                                    className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                                        tabActiva === "historial"
                                            ? "border-[#30618C] text-[#30618C]"
                                            : "border-transparent text-gray-500 hover:text-gray-700"
                                    }`}>
                                    <ClipboardList size={16} />
                                    Historial Médico
                                    {historiales.length > 0 && (
                                        <span className="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full">
                                            {historiales.length}
                                        </span>
                                    )}
                                </button>
                                <button type="button"
                                    onClick={() => setTabActiva("documentos")}
                                    className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                                        tabActiva === "documentos"
                                            ? "border-[#30618C] text-[#30618C]"
                                            : "border-transparent text-gray-500 hover:text-gray-700"
                                    }`}>
                                    <FolderOpen size={16} />
                                    Documentos del Expediente
                                </button>
                            </div>

                            {/* Tab Historial Médico */}
                            {tabActiva === "historial" && (
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <p className="text-xs text-gray-500">
                                            Consultas, diagnósticos, signos vitales y tratamientos
                                        </p>
                                        {esVeterinarioOAdmin && (
                                            <button type="button" onClick={() => setModalNuevo(true)}
                                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#30618C] text-white text-sm font-medium hover:bg-[#295579] transition-colors">
                                                <Plus size={15} />
                                                Nueva Consulta
                                            </button>
                                        )}
                                    </div>

                                    {/* Filtros */}
                                    <div className="flex flex-wrap gap-3 mb-4">
                                        <div className="relative flex-1 min-w-48">
                                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                                            <input type="text" value={busqueda}
                                                onChange={(e) => setBusqueda(e.target.value)}
                                                placeholder="Buscar por diagnóstico o veterinario..."
                                                className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-gray-50" />
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Filter size={14} className="text-gray-400" />
                                            {TIPOS.map((t) => (
                                                <button key={t} type="button"
                                                    onClick={() => setFiltroTipo(t)}
                                                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                                                        filtroTipo === t
                                                            ? "bg-[#30618C] text-white"
                                                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                                    }`}>
                                                    {t}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {cargando ? (
                                        <div className="flex justify-center py-12">
                                            <span className="loading loading-spinner loading-lg text-blue-500" />
                                        </div>
                                    ) : historialesFiltrados.length === 0 ? (
                                        <div className="text-center py-12 text-gray-400">
                                            <ClipboardList size={48} className="mx-auto mb-3 text-gray-200" />
                                            <p className="text-base font-semibold text-gray-500">
                                                {busqueda || filtroTipo !== "Todos"
                                                    ? "No se encontraron registros con ese filtro"
                                                    : "Historial Clínico vacío"}
                                            </p>
                                            <p className="text-sm mt-1 text-gray-400">
                                                {busqueda || filtroTipo !== "Todos"
                                                    ? "Probá cambiando los filtros"
                                                    : "Esta mascota aún no tiene registros clínicos"}
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="space-y-3">
                                            {historialesFiltrados
                                                .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())
                                                .map((h) => (
                                                    <div key={h.id}
                                                        onClick={() => { setHistorialSeleccionado(h); setModalDetalle(true); }}
                                                        className={`border-l-4 ${getBorderColor(h.tipo)} pl-4 py-3 hover:bg-gray-50 transition-colors rounded-r-xl border border-gray-100 cursor-pointer`}>
                                                        <div className="flex justify-between items-start gap-4">
                                                            <div className="flex-1">
                                                                <div className="flex items-center gap-2 mb-2 flex-wrap">
                                                                    <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${getTipoColor(h.tipo)}`}>
                                                                        {h.tipo}
                                                                    </span>
                                                                    <span className="text-xs text-gray-500">{h.fecha}</span>
                                                                    {h.archivos && h.archivos.length > 0 && h.archivos[0] && (
                                                                        <span className="flex items-center gap-1 text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                                                                            <Paperclip size={10} />
                                                                            {h.archivos[0].split("::")[0]}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <p className="text-sm text-gray-800 line-clamp-2">{h.diagnostico}</p>
                                                                <div className="flex gap-4 mt-2 text-xs text-gray-500">
                                                                    <span>Dr. {h.veterinario}</span>
                                                                    {h.peso && h.peso > 0 && <span>Peso: {h.peso} kg</span>}
                                                                    {h.temperatura && h.temperatura > 0 && <span>Temp: {h.temperatura}°C</span>}
                                                                </div>
                                                            </div>
                                                            <div className="flex items-center gap-1 flex-shrink-0">
                                                                {esVeterinarioOAdmin && (
                                                                    <button type="button"
                                                                        onClick={(e) => { e.stopPropagation(); setHistorialSeleccionado(h); setModalEditar(true); }}
                                                                        className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors"
                                                                        title="Editar">
                                                                        <Edit size={15} />
                                                                    </button>
                                                                )}
                                                                <button type="button"
                                                                    onClick={(e) => { e.stopPropagation(); setHistorialSeleccionado(h); setModalEliminar(true); }}
                                                                    className={`p-2 rounded-lg transition-colors ${
                                                                        esVeterinarioOAdmin
                                                                            ? "text-red-500 hover:bg-red-50"
                                                                            : "text-gray-300 cursor-not-allowed"
                                                                    }`}
                                                                    title={esVeterinarioOAdmin ? "Eliminar" : "Sin permisos"}
                                                                    disabled={!esVeterinarioOAdmin}>
                                                                    <Trash2 size={15} />
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Tab Documentos del Expediente */}
                            {tabActiva === "documentos" && (
                                <div>
                                    <p className="text-xs text-gray-500 mb-4">
                                        Consentimientos, resultados de laboratorio, radiografías, facturas y correspondencia
                                    </p>
                                    <SeccionDocumentos
                                        mascotaID={mascotaSeleccionada}
                                        mascotaNombre={mascotaActual?.nombre ?? ""}
                                        empleadoID={empleadoID}
                                    />
                                </div>
                            )}
                        </div>
                    )}

                    {/* Estado inicial sin mascota */}
                    {!mascotaSeleccionada && (
                        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-16 text-center text-gray-400">
                            <Stethoscope size={56} className="mx-auto mb-4 text-gray-200" />
                            <p className="text-lg font-semibold text-gray-500">Seleccioná un cliente y una mascota</p>
                            <p className="text-sm mt-2">Para acceder al expediente, primero seleccioná el paciente arriba</p>
                        </div>
                    )}
                </motion.div>
            </main>

            {/* Modales historial */}
            <ModalDetalleConsulta
                isOpen={modalDetalle}
                onClose={() => setModalDetalle(false)}
                historial={historialSeleccionado}
            />
            <ModalNuevaConsulta
                isOpen={modalNuevo}
                onClose={() => setModalNuevo(false)}
                mascotaId={mascotaSeleccionada}
                mascotaNombre={mascotaActual?.nombre ?? ""}
                empleadoID={empleadoID}
                onExito={() => { cargarHistoriales(); toast.success("Consulta registrada exitosamente"); }}
            />
            <ModalEditarConsulta
                isOpen={modalEditar}
                onClose={() => setModalEditar(false)}
                historial={historialSeleccionado}
                empleadoID={empleadoID}
                onExito={() => { cargarHistoriales(); toast.success("Consulta actualizada exitosamente"); }}
            />
            <ModalEliminarConsulta
                isOpen={modalEliminar}
                onClose={() => setModalEliminar(false)}
                historial={historialSeleccionado}
                onExito={() => { cargarHistoriales(); toast.success("Registro eliminado"); }}
            />
        </div>
    );
};

export default Expediente;