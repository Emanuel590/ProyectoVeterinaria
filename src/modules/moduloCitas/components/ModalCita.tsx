import { X } from "lucide-react";
import { useFetch } from "../../../global/hooks/useFetch";
import { useEffect, useState } from "react";
import type { ClienteResponse } from "../../moduloClientes/types/clientesinfo";
import type { CitasRequest } from "../types/citasInfo";
import { AgregarCitas } from "../services/citas.service";
import { toast } from "react-toastify";
import ComboBox from "../../../global/components/ComboBox";
import type { EspeciesResponse } from "../../moduloEspecies/types/EspeciesType";
import type { EstadosPendientesCitas } from "../types/citasInfo"; // ajustá el import

type Props = {
    idModal: string;
    onSuccess: () => void;
};

const ModalCita = ({ idModal, onSuccess }: Props) => {

    const [cliente, setCliente] = useState<ClienteResponse[]>([]);
    const [servicios, setServicios] = useState<ServicioResponse[]>([]);
    const [especies, setEspecies] = useState<EspeciesResponse[]>([]);
    const [citasOcupadas, setCitasOcupadas] = useState<string[]>([]);

    const clientesActivos = (cliente ?? []).filter(c => c.estado === "Activo");

    const [form, setForm] = useState<CitasRequest>({
        tipo: 0,
        nMascotas: 0,
        fecha: '',
        userID: '',
        servicioID: 0,
        estadoID: 3,
    });

    const { data: dataClientes } = useFetch<ClienteResponse[]>('Clientes');
    const { data: dataServicios } = useFetch<ServicioResponse[]>('Servicios');
    const { data: dataEspecies } = useFetch<EspeciesResponse[]>('Especies');
    const { data: dataCitasPendientes } = useFetch<EstadosPendientesCitas[]>('Citas/CitasPendientes');

    useEffect(() => {
        if (dataClientes) setCliente(dataClientes);
    }, [dataClientes]);

    useEffect(() => {
        if (dataServicios) setServicios(dataServicios);
    }, [dataServicios]);

    useEffect(() => {
        if (dataEspecies) setEspecies(dataEspecies);
    }, [dataEspecies]);

    useEffect(() => {
        if (!dataCitasPendientes) return;
        const horas = dataCitasPendientes.map(c => c.fecha.slice(0, 16));
        setCitasOcupadas(horas);
    }, [dataCitasPendientes]);

    // Genera slots de 30 min entre 7:00 y 17:30
    const generarSlots = (fechaBase: string) => {
        if (!fechaBase) return [];
        const slots = [];
        for (let h = 7; h < 18; h++) {
            for (const m of [0, 30]) {
                const hStr = String(h).padStart(2, "0");
                const mStr = String(m).padStart(2, "0");
                const value = `${fechaBase}T${hStr}:${mStr}`;
                slots.push({
                    value,
                    label: `${hStr}:${mStr}`,
                    ocupado: citasOcupadas.includes(value),
                });
            }
        }
        return slots;
    };

    const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: name === "nMascotas" ? +value : value,
        }));
    };

    const validarErrores = () => {
        if (!form.userID) return toast.error("El cliente es requerido"), false;
        if (!form.tipo || form.tipo === -1) return toast.error("La especie es requerida"), false;
        if (!form.nMascotas || form.nMascotas <= 0) return toast.error("El número de mascotas es requerido"), false;
        if (!form.servicioID || form.servicioID === -1) return toast.error("El servicio es requerido"), false;
        if (!form.fecha || form.fecha === "T00:00") return toast.error("La fecha es requerida"), false;

        const hour = new Date(form.fecha).getHours();
        if (hour < 7 || hour >= 18) return toast.warning("El horario de atención es de 7:00 a.m. a 6:00 p.m."), false;
        if (citasOcupadas.includes(form.fecha)) return toast.warning("Ese horario ya está ocupado, elegí otro."), false;

        return true;
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!validarErrores()) return;
        try {
            await AgregarCitas(form);
            onSuccess();
            toast.success("Se agregó la cita con éxito");
            limpiarFormulario();
        } catch {
            toast.error("Error al agregar la cita");
        }
    };

    const limpiarFormulario = () => {
        setForm({
            tipo: 0,
            nMascotas: 0,
            fecha: '',
            userID: '',
            servicioID: 0,
            estadoID: 3,
        });
    };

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
                    <div className="text-center mb-4">
                        <h2 className="font-bold text-lg">Agregar Cita</h2>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Cliente</legend>
                                <ComboBox
                                    value={cliente.find(c => c.userID === form.userID)?.nombre || ""}
                                    onChange={(nombreCompleto) => {
                                        const clienteSeleccionado = clientesActivos.find(c => c.nombre === nombreCompleto);
                                        setForm(prev => ({
                                            ...prev,
                                            userID: clienteSeleccionado?.userID || ""
                                        }));
                                    }}
                                    options={clientesActivos.map(c => c.nombre)}
                                    placeholder="Seleccionar o buscar cliente..."
                                    allowCustom={false}
                                />
                                <span className="label">Requerido</span>
                            </fieldset>

                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Especie</legend>
                                <select
                                    name="tipo"
                                    className="select w-full"
                                    value={form.tipo}
                                    onChange={handleSelect}
                                >
                                    <option value={'-1'}>Seleccionar Especie</option>
                                    {especies.map((e) => (
                                        <option key={e.especieID} value={e.especieID}>
                                            {e.nombre}
                                        </option>
                                    ))}
                                </select>
                                <span className="label">Requerido</span>
                            </fieldset>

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

                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Servicio</legend>
                                <select
                                    name="servicioID"
                                    className="select w-full"
                                    value={form.servicioID}
                                    onChange={handleSelect}
                                >
                                    <option value="-1">Seleccionar Servicio</option>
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

                            {/* Selector de fecha */}
                            <fieldset className="fieldset md:col-span-2">
                                <legend className="fieldset-legend">Fecha de la cita</legend>
                                <input
                                    className="input w-full rounded-2xl"
                                    type="date"
                                    min={new Date().toISOString().slice(0, 10)}
                                    value={form.fecha ? form.fecha.slice(0, 10) : ""}
                                    onChange={(e) => {
                                        const fecha = e.target.value;
                                        setForm(prev => ({ ...prev, fecha: fecha ? `${fecha}T00:00` : "" }));
                                    }}
                                    required
                                />
                                <span className="label">Requerido</span>
                            </fieldset>

                            {/* Slots de hora — aparece solo si hay fecha elegida */}
                            {form.fecha && form.fecha.length >= 10 && (
                                <fieldset className="fieldset md:col-span-2">
                                    <legend className="fieldset-legend">
                                        Horario <span className="text-[#73B2D9] font-normal">(7:00 a.m. – 6:00 p.m.)</span>
                                    </legend>
                                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mt-1">
                                        {generarSlots(form.fecha.slice(0, 10)).map((slot) => {
                                            const seleccionado = form.fecha === slot.value;
                                            return (
                                                <button
                                                    key={slot.value}
                                                    type="button"
                                                    disabled={slot.ocupado}
                                                    onClick={() => setForm(prev => ({ ...prev, fecha: slot.value }))}
                                                    className={`
                                                        rounded-xl border px-2 py-2 text-xs font-medium transition-all
                                                        ${slot.ocupado
                                                            ? "bg-base-200 text-base-content/30 border-base-300 cursor-not-allowed line-through"
                                                            : seleccionado
                                                                ? "bg-[#73B2D9] text-white border-[#73B2D9] shadow-md"
                                                                : "bg-base-100 text-base-content border-base-300 hover:border-[#73B2D9] hover:text-[#73B2D9]"
                                                        }
                                                    `}
                                                >
                                                    {slot.label}
                                                </button>
                                            );
                                        })}
                                    </div>
                                    {/* Leyenda */}
                                    <p className="text-xs text-base-content/50 flex items-center gap-1.5 mt-2">
                                        <span className="inline-block w-3 h-3 rounded bg-base-200 border border-base-300" />
                                        No disponible
                                        <span className="inline-block w-3 h-3 rounded bg-[#73B2D9] ml-2" />
                                        Seleccionado
                                    </p>
                                    <span className="label">Requerido</span>
                                </fieldset>
                            )}

                        </div>

                        <div className="text-center mt-6">
                            <button type="submit" className="btn bg-[#73B2D9] rounded-2xl">
                                Agregar
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ModalCita;