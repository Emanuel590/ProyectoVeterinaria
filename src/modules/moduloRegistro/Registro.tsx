import { Eye, EyeOff } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react";
import { useNavigate } from "react-router-dom";


const Registro = () => {
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();


    const nav = () => {
        navigate("/login")
    }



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
                    <p className="text-gray-500 text-sm">Registrarse para crear una cuenta</p>
                </div>

                <form >
                    <div className="form-control mb-4">
                        <label className="label">
                            <span className="label-text font-medium">Nombre</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Nombre"
                            className="input input-bordered w-full"
                            required

                        />
                    </div>
                    <div className="form-control mb-4">
                        <label className="label">
                            <span className="label-text font-medium">Apellido</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Apellido"
                            className="input input-bordered w-full"
                            required

                        />
                    </div>
                    <div className="form-control mb-4">
                        <label className="label">
                            <span className="label-text font-medium">Telefono</span>
                        </label>
                        <input
                            type="number"
                            placeholder="Telefono"
                            className="input input-bordered w-full"
                            required

                        />
                    </div>
                    <div className="form-control mb-4">
                        <label className="label">
                            <span className="label-text font-medium">Fecha de nacimiento</span>
                        </label>
                        <input
                            type="date"
                            placeholder="Fecha de nacimiento"
                            className="input input-bordered w-full"
                            required
                            min="1900-01-01"
                            max="2007-01-01"
                        />
                    </div>
                    <div className="form-control mb-4">
                        <label className="label">
                            <span className="label-text font-medium">Correo electrónico</span>
                        </label>
                        <input
                            type="email"
                            placeholder="ejemplo@correo.com"
                            className="input input-bordered w-full"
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

                    <button  type="submit" className="btn bg-[#73B2D9] w-full mt-2 text-white">
                        Registrarse
                    </button>
                </form>
            </motion.div>
        </div>

    )
}

export default Registro
