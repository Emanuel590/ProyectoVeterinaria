import { X } from "lucide-react";
import React, { useRef, useState, useEffect } from "react";
import { toast } from "react-toastify";

import { useFetch } from "../../../global/hooks/useFetch";
import type { EspeciesResponse } from "../../moduloEspecies/types/EspeciesType";
import type { RazasEditar, RazasResponse } from "../types/razasType";
import { EditarRaza } from "../Services/razas.service";

type Props = {
    idModal: string;
    raza: RazasResponse | null;
    onSuccess: () => void;
};

const ModalEditarRaza = ({ idModal, raza, onSuccess }: Props) => {
    const modalRef = useRef<HTMLInputElement>(null);
    const { data: especies } = useFetch<EspeciesResponse[]>("Especies");

    const [form, setForm] = useState<RazasEditar>({
        nombre: "",
        especieID: 0,
    });

    useEffect(() => {
        if (raza) {
            const especie = (especies ?? []).find((e) => e.nombre === raza.especieNombre);
            setForm({
                nombre: raza.nombre,
                especieID: especie?.especieID ?? 0,
            });
        }
    }, [raza, especies]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: name === "especieID" ? Number(value) : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!raza) return;

        try {
            await EditarRaza(raza.razaID, form);
            toast.success("Raza actualizada con éxito");
            onSuccess();
            if (modalRef.current) modalRef.current.checked = false;
        } catch (err) {
            toast.error("No se pudo actualizar la raza.");
            console.error(err);
        }
    };

    return (
        <div>
            <input ref={modalRef} type="checkbox" id={idModal} className="modal-toggle" />
            <div className="modal" role="dialog">
                <div className="modal-box">
                    <div className="text-center mb-4">
                        <h2 className="font-bold text-lg">Editar Raza</h2>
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

export default ModalEditarRaza;