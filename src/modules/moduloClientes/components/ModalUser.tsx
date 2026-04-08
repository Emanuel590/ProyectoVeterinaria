import { X } from "lucide-react";
import { useState } from "react";
import type { ClienteRequest, ClienteResponse } from "../types/clientesinfo";
import { AgregarCliente } from "../services/ClienteServices";
import { toast } from "react-toastify";
import type { EmpleadosRequest } from "../../moduloEmpleados/types/empleadoType";
import { agregarEmpleado } from "../../moduloEmpleados/services/empleado.Service";

type Props = {
    idModal: string;
    onSuccess: () => void;
    data: ClienteResponse[];
};


const ModalUser = ({ idModal, onSuccess, data }: Props) => {
    const [tabs, setTabs] = useState<string>("usuario")

    // Fecha máxima para que el usuario sea mayor de 18 años
    const maxFechaNacimiento = (() => {
        const d = new Date();
        d.setFullYear(d.getFullYear() - 18);
        return d.toISOString().slice(0, 16);
    })();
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




    const correoExistente = () => {
        const correo = form.correo.trim().toLowerCase()
        return data.some(c => c.correo.trim().toLowerCase() === correo)
    }


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: name === "telefono" ? +value : value,
        }));
    };

    const validarFormulario = () => {
        if (form.nombre === "") return toast.error("El nombre es requerido"), false;
        if (form.primerApellido === "") return toast.error("El primer apellido es requerido"), false;
        if (form.segundoApellido === "") return toast.error("El segundo apellido es requerido"), false;
        if (form.telefono === 0) return toast.error("El telefono es requerido"), false;
        if (form.contrasenaHASH === "") return toast.error("La contraseña es requerida"), false;
        if (form.correo === "") return toast.error("El correo es requerido"), false;

        if (data && correoExistente()) return toast.error("El correo ya existe"), false;

        return true;
    };


    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        try {
            await AgregarCliente(form)
            onSuccess();
            toast.success("Se agrego el cliente con exito")
            limpiarFormulario()
        } catch (err) {
            validarFormulario()
        }
    }

    const handleSubmitEmpleado = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!validarFormulario()) return;

        try {
            const resp = await AgregarCliente(form);

            const userId = (resp as any).clientesID as string;
            if (!userId) {
                toast.error("No se recibió el ID del cliente");
                return;
            }

            const empleadoPayload: EmpleadosRequest = {
                userID: userId,
                diasLibres: 0,
                diasConTurno: 0,
                estadoID: 1,
            };

            await agregarEmpleado(empleadoPayload);

            onSuccess();
            toast.success("Se agregó el empleado con éxito");
            limpiarFormulario();
        } catch (err) {
            toast.error("Error al agregar el empleado");
        }
    };

    const limpiarFormulario = () => {
        setForm({
            nombre: '',
            primerApellido: '',
            segundoApellido: '',
            correo: '',
            telefono: 0,
            contrasenaHASH: '',
            fecha: '',
            estadoID: 1,
        })
    }

    return (
        <div>
            <input type="checkbox" id={idModal} className="modal-toggle" />
            <div className="modal" role="dialog">
                <div className="modal-box">
                    <div className="flex justify-end m-0 p-0">
                        <label htmlFor={idModal} className="text-black cursor-pointer" onClick={limpiarFormulario}>
                            <X />
                        </label>
                    </div>
                    <div className="text-center flex justify-around mt-8">
                        <button
                            type="button"
                            className={`font-bold cursor-pointer border-2 rounded-t-2xl py-3 transition
        ${tabs === "usuario"
                                    ? "bg-slate-900 text-white border-slate-900"
                                    : "bg-white text-slate-800 border-slate-200 hover:bg-slate-50"}
    `}
                            onClick={() => setTabs("usuario")}
                        >
                            <span className="px-5">Agregar Usuario</span>
                        </button>


                        <button
                            type="button"
                            className={`font-bold cursor-pointer border-2 rounded-t-2xl py-3 transition
        ${tabs === "empleado"
                                    ? "bg-slate-900 text-white border-slate-900"
                                    : "bg-white text-slate-800 border-slate-200 hover:bg-slate-50"}
    `}
                            onClick={() => setTabs("empleado")}
                        >
                            <span className="px-5">Agregar Empleado</span>
                        </button>
                    </div>
                    <hr className=" m-0 p-0" />

                    {
                        tabs === "usuario" ? (
                            <>
                                <form onSubmit={handleSubmit}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <fieldset className="fieldset">
                                            <legend className="fieldset-legend">Nombre</legend>
                                            <input className="input w-full rounded-2xl" type="text" name="nombre" value={form.nombre} onChange={handleChange} />
                                            <span className="label">Requerido</span>
                                        </fieldset>
                                        <fieldset className="fieldset">
                                            <legend className="fieldset-legend">Primer Apellido</legend>
                                            <input className="input w-full rounded-2xl" type="text" name="primerApellido" value={form.primerApellido} onChange={handleChange} />
                                            <span className="label">Requerido</span>
                                        </fieldset>
                                        <fieldset className="fieldset">
                                            <legend className="fieldset-legend">Segundo Apellido</legend>
                                            <input className="input w-full rounded-2xl" type="text" name="segundoApellido" value={form.segundoApellido} onChange={handleChange} />
                                            <span className="label">Requerido</span>
                                        </fieldset>
                                        <fieldset className="fieldset">
                                            <legend className="fieldset-legend">Correo</legend>
                                            <input className="input w-full rounded-2xl" type="email" name="correo" value={form.correo} onChange={handleChange} />
                                            <span className="label">Requerido - @ .</span>
                                        </fieldset>
                                        <fieldset className="fieldset">
                                            <legend className="fieldset-legend">Fecha de Nacimiento</legend>
                                            <input className="input w-full rounded-2xl" type="datetime-local" name="fecha" value={form.fecha} max={maxFechaNacimiento} onChange={handleChange} required />
                                            <span className="label">Requerido - mayor de 18 años</span>
                                        </fieldset>
                                        <fieldset className="fieldset">
                                            <legend className="fieldset-legend">Telefono</legend>
                                            <input className="input w-full rounded-2xl" type="number" name="telefono" value={form.telefono} onChange={handleChange} />
                                            <span className="label">Requerido - 8 caracteres</span>
                                        </fieldset>
                                        <fieldset className="fieldset">
                                            <legend className="fieldset-legend">Contraseña</legend>
                                            <input className="input w-full rounded-2xl" type="password" name="contrasenaHASH" value={form.contrasenaHASH} onChange={handleChange} />
                                            <span className="label">Requerido - 8 caracteres</span>
                                        </fieldset>
                                    </div>



                                    <div className="text-center mt-6">
                                        <button type="submit" className="btn bg-[#73B2D9] rounded-2xl text-white">
                                            Guardar Cliente
                                        </button>
                                    </div>
                                </form>
                            </>
                        ) :
                            (
                                <>
                                    <form onSubmit={handleSubmitEmpleado}>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <fieldset className="fieldset">
                                                <legend className="fieldset-legend">Nombre</legend>
                                                <input className="input w-full rounded-2xl" type="text" name="nombre" value={form.nombre} onChange={handleChange} />
                                                <span className="label">Requerido</span>
                                            </fieldset>
                                            <fieldset className="fieldset">
                                                <legend className="fieldset-legend">Primer Apellido</legend>
                                                <input className="input w-full rounded-2xl" type="text" name="primerApellido" value={form.primerApellido} onChange={handleChange} />
                                                <span className="label">Requerido</span>
                                            </fieldset>
                                            <fieldset className="fieldset">
                                                <legend className="fieldset-legend">Segundo Apellido</legend>
                                                <input className="input w-full rounded-2xl" type="text" name="segundoApellido" value={form.segundoApellido} onChange={handleChange} />
                                                <span className="label">Requerido</span>
                                            </fieldset>
                                            <fieldset className="fieldset">
                                                <legend className="fieldset-legend">Correo</legend>
                                                <input className="input w-full rounded-2xl" type="email" name="correo" value={form.correo} onChange={handleChange} />
                                                <span className="label">Requerido - @ .</span>
                                            </fieldset>
                                            <fieldset className="fieldset">
                                                <legend className="fieldset-legend">Fecha de Nacimiento</legend>
                                                <input className="input w-full rounded-2xl" type="datetime-local" name="fecha" value={form.fecha} max={maxFechaNacimiento} onChange={handleChange} required />
                                                <span className="label">Requerido - mayor de 18 años</span>
                                            </fieldset>
                                            <fieldset className="fieldset">
                                                <legend className="fieldset-legend">Telefono</legend>
                                                <input className="input w-full rounded-2xl" type="number" name="telefono" value={form.telefono} onChange={handleChange} />
                                                <span className="label">Requerido - 8 caracteres</span>
                                            </fieldset>
                                            <fieldset className="fieldset">
                                                <legend className="fieldset-legend">Contraseña</legend>
                                                <input className="input w-full rounded-2xl" type="password" name="contrasenaHASH" value={form.contrasenaHASH} onChange={handleChange} />
                                                <span className="label">Requerido - 8 caracteres</span>
                                            </fieldset>
                                        </div>



                                        <div className="text-center mt-6">
                                            <button type="submit" className="btn bg-[#73B2D9] rounded-2xl text-white">
                                                Guardar Empleado
                                            </button>
                                        </div>
                                    </form>
                                </>
                            )
                    }




                </div>
            </div>
        </div>
    );
};

export default ModalUser;