import { X } from "lucide-react";
import React, { useRef, useState, useEffect } from "react";
import { toast } from "react-toastify";
import { EditarEspecies } from "../Services/Especie.service";
import type { EspeciesResponse } from "../types/EspeciesType";

type Props = {
    idModal: string;
    especie: EspeciesResponse | null;
    onSuccess: () => void;
};

const ModalEditarEspecie = ({ idModal, especie, onSuccess }: Props) => {
    const modalRef = useRef<HTMLInputElement>(null);

    const [form, setForm] = useState({ nombre: "" });

    // Cargar datos cuando cambia la especie seleccionada
    useEffect(() => {
        if (especie) {
            setForm({ nombre: especie.nombre });
        }
    }, [especie]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!especie) return;

        try {
            await EditarEspecies(especie.especieID, form);
            toast.success("Especie actualizada con éxito");
            onSuccess();
            if (modalRef.current) modalRef.current.checked = false;
        } catch (err) {
            toast.error("No se pudo actualizar la especie.");
            console.error(err);
        }
    };

    return (
        <div>
            <input ref={modalRef} type="checkbox" id={idModal} className="modal-toggle" />
            <div className="modal" role="dialog">
                <div className="modal-box">
                    <div className="text-center mb-4">
                        <h2 className="font-bold text-lg">Editar Especie</h2>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="flex gap-4 justify-center">
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Nombre</legend>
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
                                Guardar Cambios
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

export default ModalEditarEspecie;