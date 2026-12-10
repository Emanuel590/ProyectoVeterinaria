import { PawPrint, X } from "lucide-react";
import { useFetch } from "../../../global/hooks/useFetch";
import { useEffect, useState } from "react";
import type { ClienteResponse } from "../../moduloClientes/types/clientesinfo";
import type { CitasRequest } from "../types/citasInfo";
import { AgregarCitas } from "../services/citas.service";
import { toast } from "react-toastify";
import ComboBox from "../../../global/components/ComboBox";
import type { EspeciesResponse } from "../../moduloEspecies/types/EspeciesType";
import type { EstadosPendientesCitas } from "../types/citasInfo";
import type { MascotaAPIResponse } from "../../moduloMascotas/services/mascotas.service";
import type { ServicioResponse } from "../../moduloServicios/Types/serviciosType";
import { HORARIO_CORTO, HORARIO_TEXTO, estaEnHorario, horasDelDia } from "../../../global/utils/horarioClinica";

type Props = {
    idModal: string;
    onSuccess: () => void;
};

const ModalCita = ({ idModal, onSuccess }: Props) => {

    const [cliente, setCliente] = useState<ClienteResponse[]>([]);
    const [servicios, setServicios] = useState<ServicioResponse[]>([]);
    const [especies, setEspecies] = useState<EspeciesResponse[]>([]);
    const [citasOcupadas, setCitasOcupadas] = useState<string[]>([]);
    const [mascotaUsuario, setMascotaUsuario] = useState<MascotaAPIResponse[]>([]);

    const clientesActivos = (cliente ?? []).filter(c => c.estado === "Activo");

    const [form, setForm] = useState<CitasRequest>({
        tipo: 0,
        mascotaID: '',
        fecha: '',
        userID: '',
        servicioID: 0,
        estadoID: 3,
    });

    const { data: dataClientes } = useFetch<ClienteResponse[]>('Clientes');
    const { data: dataServicios } = useFetch<ServicioResponse[]>('Servicios');
    const { data: dataEspecies } = useFetch<EspeciesResponse[]>('Especies');
    const { data: dataCitasPendientes } = useFetch<EstadosPendientesCitas[]>('Citas/CitasPendientes');

    useEffect(() => { if (dataClientes) setCliente(dataClientes); }, [dataClientes]);
    useEffect(() => { if (dataServicios) setServicios(dataServicios); }, [dataServicios]);
    useEffect(() => { if (dataEspecies) setEspecies(dataEspecies); }, [dataEspecies]);

    useEffect(() => {
        if (!dataCitasPendientes) return;
        setCitasOcupadas(dataCitasPendientes.map(c => c.fecha.slice(0, 16)));
    }, [dataCitasPendientes]);

    // Cargar mascotas cuando cambia el cliente seleccionado
    useEffect(() => {
        if (!form.userID) {
            setMascotaUsuario([]);
            return;
        }
        fetch(`${import.meta.env.VITE_API_URL}/Mascotas/usuario/${form.userID}`)
            .then(r => r.json())
            .then((data: MascotaAPIResponse[]) => setMascotaUsuario(data))
            .catch(() => setMascotaUsuario([]));
    }, [form.userID]);

    const generarSlots = (fechaBase: string) => {
        if (!fechaBase) return [];
        const slots = [];
        for (const hora of horasDelDia(fechaBase)) {
            const [hStr, mStr] = hora.split(":");
            const value = `${fechaBase}T${hStr}:${mStr}`;
            slots.push({ value, label: `${hStr}:${mStr}`, ocupado: citasOcupadas.includes(value) });
        }
        return slots;
    };

    const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        if (name === "tipo") {
            // Al cambiar de especie, la mascota elegida deja de valer si es de otra especie
            setForm(prev => {
                const esOtro = Number(value) === OTRO;
                const sigueValida = esOtro || mascotaUsuario.some(m => m.mascotaID === prev.mascotaID && m.especieID === Number(value));
                return { ...prev, tipo: Number(value), mascotaID: sigueValida ? prev.mascotaID : "" };
            });
            return;
        }
        setForm(prev => ({ ...prev, [name]: value }));
    };

    // Especies de las que el cliente tiene mascotas activas (más "Otro", que muestra todas)
    // y sus mascotas de la especie elegida
    const OTRO = especies.find(e => e.nombre === "Otro")?.especieID ?? -1;
    const mascotasActivasCliente = mascotaUsuario.filter(m => m.estadoID === 1);
    const especiesDelCliente = [
        ...especies.filter(e => e.especieID !== OTRO && mascotasActivasCliente.some(m => m.especieID === e.especieID)),
        { especieID: OTRO, nombre: "Otro (ver todas)" },
    ];
    const mascotasDelTipo = Number(form.tipo) === OTRO
        ? mascotasActivasCliente
        : mascotasActivasCliente.filter(m => m.especieID === Number(form.tipo));

    const validarErrores = () => {
        if (!form.userID) return toast.error("El cliente es requerido"), false;
        if (!form.tipo || form.tipo === -1) return toast.error("La especie es requerida"), false;
        if (!form.mascotaID || form.mascotaID === ' ') return toast.error("La mascota es requerida"), false;
        if (!form.servicioID || form.servicioID === -1) return toast.error("El servicio es requerido"), false;
        if (!form.fecha || form.fecha === "T00:00") return toast.error("La fecha es requerida"), false;
        if (!estaEnHorario(form.fecha)) return toast.warning(`Fuera del horario de atención. ${HORARIO_TEXTO}`), false;
        if (citasOcupadas.includes(form.fecha)) return toast.warning("Ese horario ya está ocupado, elegí otro."), false;
        return true;
    };

    const limpiarFormulario = () => {
        setForm({ tipo: 0, mascotaID: '', fecha: '', userID: '', servicioID: 0, estadoID: 3 });
        setMascotaUsuario([]);
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!validarErrores()) return;
        try {
            // La cita guarda la especie real de la mascota (también si se eligió desde "Otro")
            const especieReal = mascotaUsuario.find(m => m.mascotaID === form.mascotaID)?.especieID ?? form.tipo;
            await AgregarCitas({ ...form, tipo: especieReal });
            onSuccess();
            toast.success("Se agregó la cita con éxito");
            limpiarFormulario();
        } catch {
            toast.error("Error al agregar la cita");
        }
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

                            {/* Cliente */}
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Cliente</legend>
                                <ComboBox
                                    value={cliente.find(c => c.userID === form.userID)?.nombre || ""}
                                    onChange={(nombreCompleto) => {
                                        const clienteSeleccionado = clientesActivos.find(c => c.nombre === nombreCompleto);
                                        setForm(prev => ({
                                            ...prev,
                                            userID: clienteSeleccionado?.userID || "",
                                            tipo: 0,       // resetear especie y mascota al cambiar cliente
                                            mascotaID: "",
                                        }));
                                    }}
                                    options={clientesActivos.map(c => c.nombre)}
                                    placeholder="Seleccionar o buscar cliente..."
                                    allowCustom={false}
                                />
                                <span className="label">Requerido</span>
                            </fieldset>

                            {/* Especie */}
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Especie</legend>
                                <select name="tipo" className="select w-full" value={form.tipo} onChange={handleSelect} disabled={!form.userID}>
                                    <option value={0}>{form.userID ? "Seleccionar Especie" : "Primero selecciona un cliente"}</option>
                                    {especiesDelCliente.map((e) => (
                                        <option key={e.especieID} value={e.especieID}>{e.nombre}</option>
                                    ))}
                                </select>
                                <span className="label">Requerido</span>
                            </fieldset>

                            {/* Mascota */}
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Mascota</legend>
                                {!form.userID ? (
                                    <p className="text-sm text-[#4C5A6D] py-2">Primero selecciona un cliente.</p>
                                ) : mascotasActivasCliente.length === 0 ? (
                                    <p className="text-sm text-[#4C5A6D] py-2">Este cliente no tiene mascotas activas.</p>
                                ) : (
                                    <select name="mascotaID" className="select w-full" value={form.mascotaID} onChange={handleSelect} disabled={!form.tipo}>
                                        <option value="">{form.tipo ? "Seleccionar Mascota" : "Primero elige la especie"}</option>
                                        {mascotasDelTipo.map(m => (
                                            <option key={m.mascotaID} value={m.mascotaID}>{m.nombre} · {m.nombreRaza}</option>
                                        ))}
                                    </select>
                                )}
                                <span className="label">Requerido</span>
                            </fieldset>

                            {/* Servicio */}
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Servicio</legend>
                                <select name="servicioID" className="select w-full" value={form.servicioID} onChange={handleSelect}>
                                    <option value="-1">Seleccionar Servicio</option>
                                    {servicios
                                        .filter(s => s.estado === "Activo")
                                        .map(s => (
                                            <option key={s.servicioID} value={s.servicioID}>{s.nombre}</option>
                                        ))}
                                </select>
                                <span className="label">Requerido</span>
                            </fieldset>

                            {/* Fecha */}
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

                            {/* Slots de hora */}
                            {form.fecha && form.fecha.length >= 10 && (
                                <fieldset className="fieldset md:col-span-2">
                                    <legend className="fieldset-legend">
                                        Horario <span className="text-[#73B2D9] font-normal">({HORARIO_CORTO})</span>
                                    </legend>
                                    {horasDelDia(form.fecha.slice(0, 10)).length === 0 && (
                                        <p className="text-xs text-[#B45309]">Ese día la clínica no atiende. Elegí otra fecha.</p>
                                    )}
                                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mt-1">
                                        {generarSlots(form.fecha.slice(0, 10)).map((slot) => {
                                            const seleccionado = form.fecha === slot.value;
                                            return (
                                                <button
                                                    key={slot.value}
                                                    type="button"
                                                    disabled={slot.ocupado}
                                                    onClick={() => setForm(prev => ({ ...prev, fecha: slot.value }))}
                                                    className={`rounded-xl border px-2 py-2 text-xs font-medium transition-all
                                                        ${slot.ocupado
                                                            ? "bg-base-200 text-base-content/30 border-base-300 cursor-not-allowed line-through"
                                                            : seleccionado
                                                                ? "bg-[#73B2D9] text-white border-[#73B2D9] shadow-md"
                                                                : "bg-base-100 text-base-content border-base-300 hover:border-[#73B2D9] hover:text-[#73B2D9]"
                                                        }`}
                                                >
                                                    {slot.label}
                                                </button>
                                            );
                                        })}
                                    </div>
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
                            <button type="submit" className="btn bg-[#73B2D9] rounded-2xl">Agregar</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ModalCita;