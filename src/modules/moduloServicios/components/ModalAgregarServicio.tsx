import { X } from "lucide-react";
import React, { useRef, useState } from "react";
import { AgregarServicios } from "../services/Servicios.service";
import { toast } from "react-toastify";

// Asegurate que tu tipo sea así (o importalo si ya existe)
type ServicioRequest = {
    nombre: string;
    precio: number;
    estadoID: number;
};

type Props = {
    idModal: string;
    onSuccess: () => void;
};

const ModalAgregarServicio = ({ idModal, onSuccess }: Props) => {
    const modalRef = useRef<HTMLInputElement>(null);

    const [form, setForm] = useState<ServicioRequest>({
        nombre: "",
        precio: 0,
        estadoID: 2,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: name === "precio" ? Number(value) : value,
        }));
    };

    const limpiarFormulario = () => {
        setForm({
            nombre: "",
            precio: 0,
            estadoID: 2, 
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            await AgregarServicios(form);
            toast.success("Se agregó el servicio con éxito");
            limpiarFormulario();
            onSuccess();

            // Cerrar modal (daisyUI)
            if (modalRef.current) modalRef.current.checked = false;
        } catch (err) {
            toast.error("No se pudo agregar el servicio. Revisá los datos o el servidor.");
            console.error(err);
        }
    };

    return (
        <div>
            <input ref={modalRef} type="checkbox" id={idModal} className="modal-toggle" />
            <div className="modal" role="dialog">
                <div className="modal-box">
                    <div className="text-center mb-4">
                        <h2 className="font-bold text-lg">Agregar Servicio</h2>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Servicio</legend>
                                <input
                                    className="input w-full rounded-2xl"
                                    type="text"
                                    name="nombre"
                                    value={form.nombre}
                                    onChange={handleChange}
                                    required
                                />
                                <span className="label">Requerido</span>
                            </fieldset>

                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Precio</legend>
                                <input
                                    className="input w-full rounded-2xl"
                                    type="number"
                                    name="precio"
                                    value={form.precio}
                                    onChange={handleChange}
                                    min={0}
                                    step="0.01"
                                    required
                                />
                                <span className="label">Requerido</span>
                            </fieldset>
                        </div>

                        <div className="text-center mt-6">
                            <button type="submit" className="btn bg-[#73B2D9] rounded-2xl">
                                Agregar
                            </button>
                        </div>
                    </form>

                    <div className="modal-action">
                        <label htmlFor={idModal} className="btn rounded-2xl bg-red-500 text-white">
                            <X />
                        </label>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModalAgregarServicio;