import { X } from "lucide-react";
import React, { useRef, useState } from "react";
import { toast } from "react-toastify";
import { AgregarEspecies } from "../Services/Especie.service";

// Asegurate que tu tipo sea así (o importalo si ya existe)
type EspeciesRequest = {
    nombre: string;
    estadoID: number;
};

type Props = {
    idModal: string;
    onSuccess: () => void;
};

const ModalAgregarEspecie = ({ idModal, onSuccess }: Props) => {
    const modalRef = useRef<HTMLInputElement>(null);

    const [form, setForm] = useState<EspeciesRequest>({
        nombre: "",
        estadoID: 1,
    });

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({
        ...prev,
        [name]: value,
    }));
};

    const limpiarFormulario = () => {
        setForm({
            nombre: "",
            estadoID: 1, 
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            await AgregarEspecies(form);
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
                        <h2 className="font-bold text-lg">Agregar Especie</h2>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className=" flex  gap-4 justify-center">
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Especie</legend>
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

export default ModalAgregarEspecie;