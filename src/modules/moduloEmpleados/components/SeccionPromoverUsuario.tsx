import { useState } from "react";
import { Search, UserCheck, CheckCircle, AlertTriangle, User } from "lucide-react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

interface UsuarioResult {
    userID: string;
    nombre: string;
    primerApellido: string;
    segundoApellido: string;
    correo: string;
    estado: string;
}

interface ModalConfirmProps {
    usuario: UsuarioResult;
    onConfirmar: () => Promise<void>;
    onCancelar: () => void;
    guardando: boolean;
}

const ModalConfirmarPromocion = ({ usuario, onConfirmar, onCancelar, guardando }: ModalConfirmProps) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 space-y-4">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <UserCheck size={20} className="text-blue-600" />
                </div>
                <div>
                    <h2 className="text-base font-bold text-[#123553]">Promover a Empleado</h2>
                    <p className="text-xs text-gray-500">Confirmar cambio de rol</p>
                </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start gap-3">
                <AlertTriangle size={18} className="text-yellow-600 shrink-0 mt-0.5" />
                <div className="text-sm text-yellow-800">
                    <p className="font-semibold mb-1">¿Confirmar promoción?</p>
                    <p>
                        <strong>{usuario.nombre} {usuario.primerApellido} {usuario.segundoApellido}</strong>
                        {" "}pasará de cliente a empleado y podrá acceder al panel de empleados.
                    </p>
                </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={onCancelar} disabled={guardando}
                    className="px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
                    Cancelar
                </button>
                <button type="button" onClick={onConfirmar} disabled={guardando}
                    className="px-5 py-2 rounded-xl bg-[#30618C] text-white text-sm font-medium hover:bg-[#295579] disabled:opacity-60 flex items-center gap-2">
                    <UserCheck size={16} />
                    {guardando ? "Promoviendo..." : "Confirmar"}
                </button>
            </div>
        </div>
    </div>
);

const SeccionPromoverUsuario = () => {
    const [busqueda, setBusqueda] = useState("");
    const [resultados, setResultados] = useState<UsuarioResult[]>([]);
    const [buscando, setBuscando] = useState(false);
    const [errorBusqueda, setErrorBusqueda] = useState("");
    const [usuarioAPromover, setUsuarioAPromover] = useState<UsuarioResult | null>(null);
    const [guardando, setGuardando] = useState(false);
    const [exitoMensaje, setExitoMensaje] = useState<string | null>(null);

    const handleBuscar = async () => {
        if (!busqueda.trim()) return;
        setErrorBusqueda("");
        setResultados([]);
        setBuscando(true);

        try {
            const { data } = await axios.get<UsuarioResult[]>(`${API_URL}/Clientes`);
            const termino = busqueda.toLowerCase().trim();
            const filtrados = data.filter((u) =>
                u.nombre?.toLowerCase().includes(termino) ||
                u.primerApellido?.toLowerCase().includes(termino) ||
                u.segundoApellido?.toLowerCase().includes(termino) ||
                u.correo?.toLowerCase().includes(termino)
            );
            setResultados(filtrados);
            if (filtrados.length === 0)
                setErrorBusqueda("No se encontraron usuarios con ese criterio.");
        } catch {
            setErrorBusqueda("Error al buscar usuarios. Intentá de nuevo.");
        } finally {
            setBuscando(false);
        }
    };

    const handlePromover = async () => {
        if (!usuarioAPromover) return;
        try {
            setGuardando(true);
            // Usa el endpoint de Empleados — no toca Clientes
            await axios.put(`${API_URL}/Empleados/${usuarioAPromover.userID}/promover`);
            const nombre = `${usuarioAPromover.nombre} ${usuarioAPromover.primerApellido}`;
            setExitoMensaje(`${nombre} fue promovido a empleado exitosamente.`);
            setUsuarioAPromover(null);
            setResultados((prev) => prev.filter((u) => u.userID !== usuarioAPromover.userID));
            setTimeout(() => setExitoMensaje(null), 4000);
        } catch (err) {
            setErrorBusqueda(
                axios.isAxiosError(err) && err.response?.data?.message
                    ? err.response.data.message
                    : "Error al promover el usuario."
            );
            setUsuarioAPromover(null);
        } finally {
            setGuardando(false);
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 mt-8">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center">
                    <UserCheck size={20} className="text-[#30618C]" />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-[#123553]">Promover Usuario a Empleado</h2>
                    <p className="text-sm text-gray-500">Buscá un usuario y asignale el rol de empleado</p>
                </div>
            </div>

            {/* Buscador */}
            <div className="flex gap-3 mb-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                        type="text"
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleBuscar()}
                        placeholder="Buscar por nombre, apellido o correo..."
                        className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-gray-50"
                    />
                </div>
                <button type="button" onClick={handleBuscar}
                    disabled={buscando || !busqueda.trim()}
                    className="px-5 py-2.5 rounded-xl bg-[#30618C] text-white text-sm font-medium hover:bg-[#295579] disabled:opacity-60 flex items-center gap-2">
                    {buscando
                        ? <span className="loading loading-spinner loading-xs" />
                        : <Search size={16} />}
                    Buscar
                </button>
            </div>

            {/* Éxito */}
            {exitoMensaje && (
                <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm mb-4">
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    {exitoMensaje}
                </div>
            )}

            {/* Error */}
            {errorBusqueda && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm mb-4">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    {errorBusqueda}
                </div>
            )}

            {/* Resultados */}
            {resultados.length > 0 && (
                <div className="space-y-2">
                    {resultados.map((u) => (
                        <div key={u.userID}
                            className="flex items-center justify-between px-4 py-3 border border-gray-100 rounded-xl bg-gray-50 hover:bg-blue-50 hover:border-blue-200 transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-[#E3EFFB] border border-[#C7D8EE] flex items-center justify-center">
                                    <User size={16} className="text-[#30618C]" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-[#123553]">
                                        {u.nombre} {u.primerApellido} {u.segundoApellido}
                                    </p>
                                    <p className="text-xs text-gray-500">{u.correo}</p>
                                </div>
                            </div>
                            <button type="button" onClick={() => setUsuarioAPromover(u)}
                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#30618C] text-white text-xs font-medium hover:bg-[#295579] transition-colors">
                                <UserCheck size={14} />
                                Promover
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal confirmación */}
            {usuarioAPromover && (
                <ModalConfirmarPromocion
                    usuario={usuarioAPromover}
                    onConfirmar={handlePromover}
                    onCancelar={() => setUsuarioAPromover(null)}
                    guardando={guardando}
                />
            )}
        </div>
    );
};

export default SeccionPromoverUsuario;