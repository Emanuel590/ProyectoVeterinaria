import { X } from "lucide-react";
import { useFetch } from "../../../global/hooks/useFetch";
import { useEffect, useState } from "react";
import type { ClienteResponse } from "../../moduloClientes/types/clientesinfo";
import type { CitasRequest } from "../types/citasInfo";
import { AgregarCitas } from "../services/citas.service";
import { toast } from "react-toastify";


type Props = {
    idModal: string;
    onSuccess: () => void;
};


const ModalCita = ({ idModal, onSuccess }: Props) => {

    const [cliente, setCliente] = useState<ClienteResponse[]>([]);
    const [servicios, setServicios] = useState<ServicioResponse[]>([]);
    const [form, setForm] = useState<CitasRequest>({
        tipo: '',
        nMascotas: 0,
        fecha: '',
        userID: '',
        servicioID: 0,
        estadoID: 2,
    })

    const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value,
        }));
    };

        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: name === "nMascotas" ? +value : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        try {
            await AgregarCitas(form)
            onSuccess();
            toast.success("Se agrego el cliente con exito")
            limpiarFormulario()
        } catch (err) {
            
        }
    }

    const limpiarFormulario = () => {
        setForm({
            tipo: '',
            nMascotas: 0,
            fecha: '',
            userID: '',
            servicioID: 0,
            estadoID: 2,
        })
    }


    const { data: dataClientes } = useFetch<ClienteResponse[]>('Clientes');
    const { data: dataServicios } = useFetch<ServicioResponse[]>('Servicios');


    useEffect(() => {
        if (dataClientes) setCliente(dataClientes);
    }, [dataClientes]);

    useEffect(() => {
        if (dataServicios) setServicios(dataServicios);
    }, [dataServicios]);



    return (
        <div>
            <input type="checkbox" id={idModal} className="modal-toggle" />
            <div className="modal" role="dialog">
                <div className="modal-box">
                    <div className="text-center mb-4">
                        <h2 className="font-bold text-lg">Agregar Cita</h2>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            {/* CLIENTE */}
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Cliente</legend>

                                <select
                                    name="userID"
                                    className="select w-full"
                                    value={form.userID}
                                    onChange={handleSelect}
                                >
                                    <option value="">Seleccionar Cliente</option>

                                    {cliente
                                        .filter(c => c.estado === "Activo")
                                        .map(c => (
                                            <option key={c.userID} value={c.userID}>
                                                {c.nombre}
                                            </option>
                                        ))}
                                </select>

                                <span className="label">Requerido</span>
                            </fieldset>

                            {/* TIPO MASCOTA */}
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Tipo de mascota</legend>

                                <select
                                    name="tipo"
                                    className="select w-full"
                                    value={form.tipo}
                                    onChange={handleSelect}
                                >
                                    <option value="">Seleccionar</option>
                                    <option value="Perro">Perro</option>
                                    <option value="Gato">Gato</option>
                                </select>

                                <span className="label">Requerido</span>
                            </fieldset>

                            {/* CANTIDAD */}
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Cantidad de Mascotas</legend>

                                <input
                                    className="input w-full rounded-2xl"
                                    type="number"
                                    name="nMascotas"
                                    value={form.nMascotas}
                                    onChange={handleChange}
                                    min={1}
                                    required
                                />

                                <span className="label">Requerido</span>
                            </fieldset>

                            {/* SERVICIO */}
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Servicio</legend>

                                <select
                                    name="servicioID"
                                    className="select w-full"
                                    value={form.servicioID}
                                    onChange={handleSelect}
                                >
                                    <option value="">Seleccionar Servicio</option>

                                    {servicios
                                        .filter(s => s.estado === "Activo")
                                        .map(s => (
                                            <option key={s.servicioID} value={s.servicioID}>
                                                {s.nombre}
                                            </option>
                                        ))}
                                </select>

                                <span className="label">Requerido</span>
                            </fieldset>

                            {/* FECHA */}
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Fecha de la cita</legend>

                                <input
                                    className="input w-full rounded-2xl"
                                    type="datetime-local"
                                    name="fecha"
                                    value={form.fecha}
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

export default ModalCita;
