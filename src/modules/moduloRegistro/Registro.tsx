import { Eye, EyeOff } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { ClienteRequest } from "../moduloClientes/types/clientesinfo";
import { AgregarCliente } from "./services/RegistroServices";
import { sha256 } from "js-sha256";
import { toast } from "react-toastify";


const Registro = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [form, setForm] = useState<ClienteRequest>({
        nombre: '',
        primerApellido: '',
        segundoApellido: '',
        correo: '',
        telefono: 0,
        contrasenaHASH: '',
        fecha: '',
        estadoID: 1,
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: name === "telefono" ? +value : value,
        }));
    };





    const navigate = useNavigate();



    const nav = () => {
        navigate("/login")
    }

        const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            await AgregarCliente(form);
            toast.success("Registrado con éxito");
            nav();
        }catch(err){
            console.log(err)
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
                    <p className="text-gray-500 text-sm">Registrarse para crear una cuenta</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-control mb-4">
                        <label className="label">
                            <span className="label-text font-medium">Nombre</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Nombre"
                            className="input input-bordered w-full"
                            name="nombre"
                            value={form.nombre}
                            onChange={handleChange}
                            required


                        />
                    </div>
                    <div className="form-control mb-4">
                        <label className="label">
                            <span className="label-text font-medium">Primer Apellido</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Apellido"
                            className="input input-bordered w-full"
                            name="primerApellido"
                            value={form.primerApellido}
                            onChange={handleChange}
                            required

                        />
                    </div>
                    <div className="form-control mb-4">
                        <label className="label">
                            <span className="label-text font-medium">Segundo Apellido</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Apellido"
                            className="input input-bordered w-full"
                            name="segundoApellido"
                            value={form.segundoApellido}
                            onChange={handleChange}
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
                            name="telefono"
                            value={form.telefono}
                            onChange={handleChange}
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
                            name="fecha"
                            value={form.fecha}
                            onChange={handleChange}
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
                            name="correo"
                            value={form.correo}
                            onChange={handleChange}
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
                            name="contrasenaHASH"
                            value={form.contrasenaHASH}
                            onChange={handleChange}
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

                    <button type="submit" className="btn bg-[#73B2D9] w-full mt-2 text-white">
                        Registrarse
                    </button>
                </form>
            </motion.div>
        </div>

    )
}

export default Registro
