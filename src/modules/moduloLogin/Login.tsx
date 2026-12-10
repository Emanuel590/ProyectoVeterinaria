import { Eye, EyeOff } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./components/AuthContext";

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [correo, setCorreo]             = useState("");
    const [contrasena, setContrasena]     = useState("");

    const { login, loading, error } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            await login(correo, contrasena);
            navigate("/"); 
        } catch {
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-[#30618C] to-blue-300">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="card w-full max-w-md shadow-xl bg-white rounded-2xl p-6"
            >
                <div className="text-center mb-6">
                    <h1 className="text-2xl font-bold text-[#263238]">Clinica Veterinaria Drs Villalobos</h1>
                    <p className="text-gray-500 text-sm">Inicia sesión para continuar</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-control mb-4">
                        <label className="label">
                            <span className="label-text font-medium">Correo electrónico</span>
                        </label>
                        <input
                            type="email"
                            placeholder="ejemplo@correo.com"
                            className="input input-bordered w-full"
                            value={correo}
                            onChange={e => setCorreo(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-control mb-4 relative">
                        <label className="label">
                            <span className="label-text font-medium">Contraseña</span>
                        </label>
                        <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="********"
                            className="input input-bordered w-full pr-10"
                            value={contrasena}
                            onChange={e => setContrasena(e.target.value)}
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-8.5 text-gray-500 hover:text-gray-700"
                        >
                            {showPassword ? <Eye size={22} /> : <EyeOff size={22} />}
                        </button>
                    </div>

                    {error && (
                        <p className="text-red-500 text-sm text-center mb-2">{error}</p>
                    )}

                    <div className="text-right -mt-2 mb-3">
                        <Link to="/recuperar-contrasena" className="text-sm text-[#30618C] hover:underline">
                            ¿Olvidaste tu contraseña?
                        </Link>
                    </div>

                    <div className="text-center">
                        <Link to={"/registro"} className="text-gray-500 w-full mt-2">
                            No tienes cuenta, create una
                        </Link>
                    </div>

                    <button
                        type="submit"
                        className="btn bg-[#73B2D9] w-full mt-2 text-white"
                        disabled={loading}
                    >
                        {loading ? "Ingresando..." : "Iniciar sesión"}
                    </button>
                </form>
            </motion.div>
        </div>
    );
}

export default Login;