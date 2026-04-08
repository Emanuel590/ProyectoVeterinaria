import { X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { EditarServicio } from "../services/Servicios.service";
import { useFetch } from "../../../global/hooks/useFetch";

type ServicioResponse = {
    servicioID: number;
    nombre: string;
    precio: number;
    estado: string;
};

type ServicioEditar = {
    nombre: string;
    precio: number;
};

type Props = {
    idModal: string;
    servicioID: number | null;
    onSuccess: () => void;
};

const ModalEditarServicio = ({ idModal, servicioID, onSuccess }: Props) => {
    const modalRef = useRef<HTMLInputElement>(null);

    const { data: servicios } = useFetch<ServicioResponse[]>("Servicios");

    const [form, setForm] = useState<ServicioEditar>({
        nombre: "",
        precio: 0,
    });

    useEffect(() => {
        if (!servicioID || !servicios) return;

        const servicio = servicios.find((x) => x.servicioID === servicioID);

        if (servicio) {
            setForm({
                nombre: servicio.nombre ?? "",
                precio: Number(servicio.precio ?? 0),
            });
        }
    }, [servicioID, servicios]);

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
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!servicioID) {
            toast.error("No se encontró el servicio a editar");
            return;
        }

        try {
            await EditarServicio(servicioID, form);
            toast.success("Servicio editado con éxito");
            onSuccess();
            limpiarFormulario();

            if (modalRef.current) modalRef.current.checked = false;
        } catch (err) {
            toast.error("No se pudo editar el servicio");
            console.error(err);
        }
    };

    return (
        <div>
            <input
                ref={modalRef}
                type="checkbox"
                id={idModal}
                className="modal-toggle"
            />

            <div className="modal" role="dialog">
                <div className="modal-box">
                    <div className="text-center mb-4">
                        <h2 className="font-bold text-lg">Editar Servicio</h2>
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
                                Guardar cambios
                            </button>
                        </div>
                    </form>

                    <div className="modal-action">
                        <label
                            htmlFor={idModal}
                            className="btn rounded-2xl bg-red-500 text-white"
                        >
                            <X />
                        </label>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModalEditarServicio;