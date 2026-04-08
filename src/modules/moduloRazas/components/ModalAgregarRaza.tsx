import { X } from "lucide-react";
import React, { useRef, useState } from "react";
import { toast } from "react-toastify";
import { useFetch } from "../../../global/hooks/useFetch";
import type { EspeciesResponse } from "../../moduloEspecies/types/EspeciesType";
import type { RazasRequest } from "../types/razasType";
import { AgregarRaza } from "../Services/razas.service";

type Props = {
    idModal: string;
    onSuccess: () => void;
};

const ModalAgregarRaza = ({ idModal, onSuccess }: Props) => {
    const modalRef = useRef<HTMLInputElement>(null);
    const { data: especies } = useFetch<EspeciesResponse[]>("Especies");

    const [form, setForm] = useState<RazasRequest>({
        nombre: "",
        especieID: 0,
        estadoID: 1,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: name === "especieID" ? Number(value) : value,
        }));
    };

    const limpiarFormulario = () => {
        setForm({ nombre: "", especieID: 0, estadoID: 1 });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!form.especieID) return toast.error("Seleccioná una especie");

        try {
            await AgregarRaza(form);
            toast.success("Raza agregada con éxito");
            limpiarFormulario();
            onSuccess();
            if (modalRef.current) modalRef.current.checked = false;
        } catch (err) {
            toast.error("No se pudo agregar la raza.");
            console.error(err);
        }
    };

    return (
        <div>
            <input ref={modalRef} type="checkbox" id={idModal} className="modal-toggle" />
            <div className="modal" role="dialog">
                <div className="modal-box">
                    <div className="text-center mb-4">
                        <h2 className="font-bold text-lg">Agregar Raza</h2>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="flex flex-col gap-4 items-center">
                            <fieldset className="fieldset w-full">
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

                            <fieldset className="fieldset w-full">
                                <legend className="fieldset-legend">Especie</legend>
                                <select
                                    className="select w-full rounded-2xl"
                                    name="especieID"
                                    value={form.especieID}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value={0} disabled>Seleccionar especie...</option>
                                    {(especies ?? [])
                                        .filter((e) => e.estado === "Activo")
                                        .map((e) => (
                                            <option key={e.especieID} value={e.especieID}>
                                                {e.nombre}
                                            </option>
                                        ))}
                                </select>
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

export default ModalAgregarRaza;