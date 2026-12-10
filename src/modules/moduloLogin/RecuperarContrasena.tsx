import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Eye, EyeOff, MailCheck } from "lucide-react";
import { toast } from "react-toastify";

const API = import.meta.env.VITE_API_URL;

// Misma regla que valida la API: mínimo 8 caracteres, con letras y números
const problemaContrasena = (c: string): string | null => {
    if (c.length < 8) return "Debe tener al menos 8 caracteres.";
    if (!/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(c) || !/\d/.test(c)) return "Debe tener al menos una letra y un número.";
    return null;
};

const post = async (ruta: string, body: unknown) => {
    const res = await fetch(`${API}/Recuperacion/${ruta}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, message: (data?.message as string) ?? "" };
};

const RecuperarContrasena = () => {
    const navigate = useNavigate();
    const [params] = useSearchParams();
    const [paso, setPaso] = useState<"correo" | "codigo">("correo");
    const [correo, setCorreo] = useState(params.get("correo") ?? "");
    const [codigo, setCodigo] = useState("");
    const [nueva, setNueva] = useState("");
    const [confirmar, setConfirmar] = useState("");
    const [verContrasena, setVerContrasena] = useState(false);
    const [enviando, setEnviando] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [aviso, setAviso] = useState<string | null>(null);

    const pedirCodigo = async (e?: React.FormEvent) => {
        e?.preventDefault();
        setError(null);
        setEnviando(true);
        try {
            const r = await post("solicitar", { correo: correo.trim() });
            if (!r.ok) return setError(r.message || "No pudimos enviar el código. Intenta de nuevo.");
            setAviso(r.message);
            setPaso("codigo");
        } catch {
            setError("No pudimos conectar con el servidor. Intenta de nuevo.");
        } finally {
            setEnviando(false);
        }
    };

    const restablecer = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        if (!/^\d{6}$/.test(codigo)) return setError("El código tiene 6 números.");
        const problema = problemaContrasena(nueva);
        if (problema) return setError(problema);
        if (nueva !== confirmar) return setError("Las contraseñas no coinciden.");

        setEnviando(true);
        try {
            const r = await post("restablecer", { correo: correo.trim(), codigo, contrasenaNueva: nueva });
            if (!r.ok) return setError(r.message || "No pudimos cambiar la contraseña.");
            toast.success(r.message || "Contraseña cambiada.");
            navigate("/login");
        } catch {
            setError("No pudimos conectar con el servidor. Intenta de nuevo.");
        } finally {
            setEnviando(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-[#30618C] to-blue-300 px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="card w-full max-w-md shadow-xl bg-white rounded-2xl p-6"
            >
                <Link to="/login" className="inline-flex items-center gap-2 text-sm text-[#30618C] hover:underline mb-4">
                    <ArrowLeft size={16} /> Volver al inicio de sesión
                </Link>

                <div className="text-center mb-6">
                    <h1 className="text-2xl font-bold text-[#263238]">Recuperar contraseña</h1>
                    <p className="text-gray-500 text-sm mt-1">
                        {paso === "correo"
                            ? "Escribe el correo de tu cuenta y te enviamos un código."
                            : "Escribe el código que te enviamos y tu nueva contraseña."}
                    </p>
                </div>

                {paso === "correo" ? (
                    <form onSubmit={pedirCodigo} className="space-y-4">
                        <div className="form-control">
                            <label className="label"><span className="label-text font-medium">Correo electrónico</span></label>
                            <input
                                type="email"
                                className="input input-bordered w-full"
                                placeholder="ejemplo@correo.com"
                                value={correo}
                                onChange={(e) => setCorreo(e.target.value)}
                                required
                                autoFocus
                            />
                        </div>
                        {error && <p className="text-error text-sm">{error}</p>}
                        <button type="submit" disabled={enviando} className="btn bg-[#73B2D9] w-full text-white">
                            {enviando ? "Enviando..." : "Enviar código"}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={restablecer} className="space-y-4">
                        {aviso && (
                            <div className="flex gap-2 rounded-xl bg-[#E3EFFB] p-3 text-sm text-[#30618C]">
                                <MailCheck size={18} className="shrink-0 mt-0.5" />
                                <span>{aviso}</span>
                            </div>
                        )}
                        <div className="form-control">
                            <label className="label"><span className="label-text font-medium">Código de 6 números</span></label>
                            <input
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                maxLength={6}
                                className="input input-bordered w-full tracking-[0.4em] text-center text-lg"
                                placeholder="000000"
                                value={codigo}
                                onChange={(e) => setCodigo(e.target.value.replace(/\D/g, "").slice(0, 6))}
                                required
                                autoFocus
                            />
                        </div>
                        <div className="form-control relative">
                            <label className="label"><span className="label-text font-medium">Nueva contraseña</span></label>
                            <input
                                type={verContrasena ? "text" : "password"}
                                autoComplete="new-password"
                                className="input input-bordered w-full pr-10"
                                value={nueva}
                                onChange={(e) => setNueva(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setVerContrasena(!verContrasena)}
                                className="absolute right-4 top-9 text-gray-500 hover:text-gray-700"
                                aria-label={verContrasena ? "Ocultar contraseña" : "Mostrar contraseña"}
                            >
                                {verContrasena ? <Eye size={20} /> : <EyeOff size={20} />}
                            </button>
                            <p className="text-gray-400 text-xs mt-1">Mínimo 8 caracteres, con letras y números.</p>
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text font-medium">Confirmar contraseña</span></label>
                            <input
                                type={verContrasena ? "text" : "password"}
                                autoComplete="new-password"
                                className="input input-bordered w-full"
                                value={confirmar}
                                onChange={(e) => setConfirmar(e.target.value)}
                                required
                            />
                        </div>
                        {error && <p className="text-error text-sm">{error}</p>}
                        <button type="submit" disabled={enviando} className="btn bg-[#73B2D9] w-full text-white">
                            {enviando ? "Guardando..." : "Cambiar contraseña"}
                        </button>
                        <button
                            type="button"
                            disabled={enviando}
                            onClick={() => pedirCodigo()}
                            className="w-full text-sm text-[#30618C] hover:underline"
                        >
                            ¿No te llegó? Enviar otro código
                        </button>
                    </form>
                )}
            </motion.div>
        </div>
    );
};

export default RecuperarContrasena;
