import { Eye, EyeOff } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { ClienteRequest } from "../moduloClientes/types/clientesinfo";
import { AgregarCliente } from "./services/RegistroServices";
import { toast } from "react-toastify";

interface FormErrors {
    nombre?: string;
    primerApellido?: string;
    segundoApellido?: string;
    correo?: string;
    telefono?: string;
    contrasenaHASH?: string;
    fecha?: string;
    terminos?: string;
}

const Registro = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [aceptaTerminos, setAceptaTerminos] = useState(false);
    const [errors, setErrors] = useState<FormErrors>({});
    const [form, setForm] = useState<ClienteRequest>({
        nombre: '',
        primerApellido: '',
        segundoApellido: '',
        correo: '',
        telefono: 0,
        contrasenaHASH: '',
        fecha: '',
        estadoID: 1,
    });

    const navigate = useNavigate();

    const getMaxBirthDate = (): string => {
        const today = new Date();
        today.setFullYear(today.getFullYear() - 18);
        return today.toISOString().split('T')[0];
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: name === "telefono" ? +value : value,
        }));
        setErrors(prev => ({ ...prev, [name]: undefined }));
    };

    const validate = (): boolean => {
        const newErrors: FormErrors = {};

        const telefonoStr = String(form.telefono);
        if (telefonoStr.length !== 8) {
            newErrors.telefono = "El teléfono debe tener exactamente 8 dígitos.";
        }

        const passwordRegex = /^(?=.*\d).{4,}$/;
        if (!passwordRegex.test(form.contrasenaHASH)) {
            newErrors.contrasenaHASH = "La contraseña debe tener al menos 4 caracteres y contener un número.";
        }

        if (form.fecha) {
            const birthDate = new Date(form.fecha);
            const today = new Date();
            const minAge = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
            if (birthDate > minAge) {
                newErrors.fecha = "Debes tener al menos 18 años para registrarte.";
            }
        } else {
            newErrors.fecha = "La fecha de nacimiento es requerida.";
        }

        if (!aceptaTerminos) {
            newErrors.terminos = "Debes aceptar los términos y condiciones para crear tu cuenta.";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!validate()) return;

        try {
            await AgregarCliente(form);
            toast.success("¡Registrado con éxito!");
            navigate("/login");
        } catch (err: any) {
            // Manejo de errores del backend
            const status = err?.response?.status;
            const message = err?.response?.data?.message || err?.message || "";

            if (
                status === 409 ||
                message.toLowerCase().includes("correo") ||
                message.toLowerCase().includes("email") ||
                message.toLowerCase().includes("duplicate") ||
                message.toLowerCase().includes("ya existe")
            ) {
                setErrors(prev => ({
                    ...prev,
                    correo: "Este correo electrónico ya está registrado.",
                }));
            } else {
                toast.error("Ocurrió un error al registrarse. Intente de nuevo.");
            }
            console.error(err);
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
                    {/* Nombre */}
                    <div className="form-control mb-4">
                        <label className="label">
                            <span className="label-text font-medium">Nombre</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Nombre"
                            className={`input input-bordered w-full ${errors.nombre ? 'input-error' : ''}`}
                            name="nombre"
                            value={form.nombre}
                            onChange={handleChange}
                            required
                        />
                        {errors.nombre && <p className="text-error text-xs mt-1">{errors.nombre}</p>}
                    </div>

                    {/* Primer Apellido */}
                    <div className="form-control mb-4">
                        <label className="label">
                            <span className="label-text font-medium">Primer Apellido</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Apellido"
                            className={`input input-bordered w-full ${errors.primerApellido ? 'input-error' : ''}`}
                            name="primerApellido"
                            value={form.primerApellido}
                            onChange={handleChange}
                            required
                        />
                        {errors.primerApellido && <p className="text-error text-xs mt-1">{errors.primerApellido}</p>}
                    </div>

                    {/* Segundo Apellido */}
                    <div className="form-control mb-4">
                        <label className="label">
                            <span className="label-text font-medium">Segundo Apellido</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Apellido"
                            className={`input input-bordered w-full ${errors.segundoApellido ? 'input-error' : ''}`}
                            name="segundoApellido"
                            value={form.segundoApellido}
                            onChange={handleChange}
                            required
                        />
                        {errors.segundoApellido && <p className="text-error text-xs mt-1">{errors.segundoApellido}</p>}
                    </div>

                    {/* Teléfono */}
                    <div className="form-control mb-4">
                        <label className="label">
                            <span className="label-text font-medium">Teléfono</span>
                        </label>
                        <input
                            type="number"
                            placeholder="Teléfono"
                            className={`input input-bordered w-full ${errors.telefono ? 'input-error' : ''}`}
                            name="telefono"
                            value={form.telefono || ''}
                            onChange={handleChange}
                            required
                        />
                        {errors.telefono
                            ? <p className="text-error text-xs mt-1">{errors.telefono}</p>
                            : <p className="text-gray-400 text-xs mt-1">Debe tener exactamente 8 dígitos.</p>
                        }
                    </div>

                    {/* Fecha de nacimiento */}
                    <div className="form-control mb-4">
                        <label className="label">
                            <span className="label-text font-medium">Fecha de nacimiento</span>
                        </label>
                        <input
                            type="date"
                            className={`input input-bordered w-full ${errors.fecha ? 'input-error' : ''}`}
                            name="fecha"
                            value={form.fecha}
                            onChange={handleChange}
                            required
                            min="1900-01-01"
                            max={getMaxBirthDate()}
                        />
                        {errors.fecha
                            ? <p className="text-error text-xs mt-1">{errors.fecha}</p>
                            : <p className="text-gray-400 text-xs mt-1">Debes tener al menos 18 años.</p>
                        }
                    </div>

                    {/* Correo */}
                    <div className="form-control mb-4">
                        <label className="label">
                            <span className="label-text font-medium">Correo electrónico</span>
                        </label>
                        <input
                            type="email"
                            placeholder="ejemplo@correo.com"
                            className={`input input-bordered w-full ${errors.correo ? 'input-error' : ''}`}
                            name="correo"
                            value={form.correo}
                            onChange={handleChange}
                            required
                        />
                        {errors.correo && <p className="text-error text-xs mt-1">{errors.correo}</p>}
                    </div>

                    {/* Contraseña */}
                    <div className="form-control mb-4 relative">
                        <label className="label">
                            <span className="label-text font-medium">Contraseña</span>
                        </label>
                        <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="********"
                            className={`input input-bordered w-full pr-10 ${errors.contrasenaHASH ? 'input-error' : ''}`}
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
                        {errors.contrasenaHASH
                            ? <p className="text-error text-xs mt-1">{errors.contrasenaHASH}</p>
                            : <p className="text-gray-400 text-xs mt-1">Mínimo 4 caracteres y al menos 1 número.</p>
                        }
                    </div>

                    {/* Aceptación de términos (los enlaces abren en otra pestaña para no perder el formulario) */}
                    <div className="form-control mb-4">
                        <label className="flex items-start gap-3 cursor-pointer">
                            <input
                                type="checkbox"
                                className={`checkbox checkbox-sm mt-0.5 ${errors.terminos ? 'checkbox-error' : ''}`}
                                checked={aceptaTerminos}
                                onChange={(e) => {
                                    setAceptaTerminos(e.target.checked);
                                    setErrors(prev => ({ ...prev, terminos: undefined }));
                                }}
                            />
                            <span className="text-sm text-gray-600">
                                Acepto los{" "}
                                <a href="/terminos" target="_blank" rel="noreferrer" className="text-[#30618C] underline">
                                    Términos y condiciones
                                </a>{" "}
                                y la{" "}
                                <a href="/cookies" target="_blank" rel="noreferrer" className="text-[#30618C] underline">
                                    Política de cookies
                                </a>
                                .
                            </span>
                        </label>
                        {errors.terminos && <p className="text-error text-xs mt-1">{errors.terminos}</p>}
                    </div>

                    <button type="submit" className="btn bg-[#73B2D9] w-full mt-2 text-white">
                        Registrarse
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default Registro;