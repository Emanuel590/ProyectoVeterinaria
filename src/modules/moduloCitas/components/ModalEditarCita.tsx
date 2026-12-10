import { X } from "lucide-react";
import { useFetch } from "../../../global/hooks/useFetch";
import { useEffect, useMemo, useState } from "react";
import type { ClienteResponse } from "../../moduloClientes/types/clientesinfo";
import { toast } from "react-toastify";
import ComboBox from "../../../global/components/ComboBox";
import type {
    EstadosPendientesCitas,
    CitasResponseTotal,
    CitaEstado
} from "../types/citasInfo";
import type { EspeciesResponse } from "../../moduloEspecies/types/EspeciesType";
import type { MascotaAPIResponse } from "../../moduloMascotas/services/mascotas.service";
import { EditarCita } from "../services/citas.service";
import type { ServicioResponse } from "../../moduloServicios/Types/serviciosType";
import { HORARIO_CORTO, HORARIO_TEXTO, estaEnHorario, horasDelDia } from "../../../global/utils/horarioClinica";

type Props = {
    idModal: string;
    citaID: string;
    onSuccess: () => void;
    onClose: () => void;
};

const formInicial: CitaEstado = {
    tipo: 0,
    mascotaID: "",
    fecha: "",
    servicioID: 0,
};

const ModalEditarCita = ({ idModal, citaID, onSuccess, onClose }: Props) => {
    const [cliente, setCliente] = useState<ClienteResponse[]>([]);
    const [servicios, setServicios] = useState<ServicioResponse[]>([]);
    const [especies, setEspecies] = useState<EspeciesResponse[]>([]);
    const [citasOcupadas, setCitasOcupadas] = useState<string[]>([]);
    const [mascotaUsuario, setMascotaUsuario] = useState<MascotaAPIResponse[]>([]);

    const [form, setForm] = useState<CitaEstado>(formInicial);
    const [userIDSeleccionado, setUserIDSeleccionado] = useState("");
    const [cargandoCita, setCargandoCita] = useState(false);

    const { data: dataClientes } = useFetch<ClienteResponse[]>("Clientes");
    const { data: dataServicios } = useFetch<ServicioResponse[]>("Servicios");
    const { data: dataEspecies } = useFetch<EspeciesResponse[]>("Especies");
    const { data: dataCitasPendientes } =
        useFetch<EstadosPendientesCitas[]>("Citas/CitasPendientes");
    const { data: dataCitas } = useFetch<CitasResponseTotal[]>("Citas");

    const clientesActivos = useMemo(
        () => (cliente ?? []).filter((c) => c.estado === "Activo"),
        [cliente]
    );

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
        setCitasOcupadas(dataCitasPendientes.map((c) => c.fecha.slice(0, 16)));
    }, [dataCitasPendientes]);

    useEffect(() => {
        if (!userIDSeleccionado) {
            setMascotaUsuario([]);
            return;
        }

        fetch(`${import.meta.env.VITE_API_URL}/Mascotas/usuario/${userIDSeleccionado}`)
            .then((r) => r.json())
            .then((data: MascotaAPIResponse[]) => setMascotaUsuario(data))
            .catch(() => setMascotaUsuario([]));
    }, [userIDSeleccionado]);

    useEffect(() => {
        if (!citaID) {
            setForm(formInicial);
            setUserIDSeleccionado("");
            setMascotaUsuario([]);
            setCargandoCita(false);
            return;
        }

        if (!dataCitas || especies.length === 0) {
            setCargandoCita(true);
            return;
        }

        setCargandoCita(true);

        const cita = dataCitas.find((x) => x.citaID === citaID);

        if (!cita) {
            setForm(formInicial);
            setUserIDSeleccionado("");
            setMascotaUsuario([]);
            setCargandoCita(false);
            return;
        }


        const especieID = especies.find((e) => e.nombre === cita.tipoNombre)?.especieID ?? 0;

        setForm({
            tipo: especieID,
            mascotaID: cita.mascotaID ?? "",
            fecha: cita.fecha ?? "",
            servicioID: Number(cita.servicioID ?? 0),
        });

        setUserIDSeleccionado(cita.userID ?? "");
        setCargandoCita(false);
    }, [citaID, dataCitas, especies]);

    const generarSlots = (fechaBase: string) => {
        if (!fechaBase) return [];

        const slots = [];
        for (const hora of horasDelDia(fechaBase)) {
            const [hStr, mStr] = hora.split(":");
            const value = `${fechaBase}T${hStr}:${mStr}`;

            slots.push({
                value,
                label: `${hStr}:${mStr}`,
                ocupado: citasOcupadas.includes(value) && form.fecha !== value,
            });
        }

        return slots;
    };

    const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]:
                name === "tipo" || name === "servicioID"
                    ? Number(value)
                    : value,
        }));
    };

    const validarErrores = () => {
        if (!userIDSeleccionado) return toast.error("El cliente es requerido"), false;
        if (!form.tipo || form.tipo === -1) return toast.error("La especie es requerida"), false;
        if (!form.mascotaID || form.mascotaID.trim() === "") return toast.error("La mascota es requerida"), false;
        if (!form.servicioID || form.servicioID === -1) return toast.error("El servicio es requerido"), false;
        if (!form.fecha || form.fecha === "T00:00") return toast.error("La fecha es requerida"), false;

        if (!estaEnHorario(form.fecha)) {
            return toast.warning(`Fuera del horario de atención. ${HORARIO_TEXTO}`), false;
        }

        if (citasOcupadas.includes(form.fecha)) {
            const citaActual = dataCitas?.find((x) => x.citaID === citaID);
            if (citaActual?.fecha !== form.fecha) {
                return toast.warning("Ese horario ya está ocupado, elegí otro."), false;
            }
        }

        return true;
    };

    const limpiarFormulario = () => {
        setForm(formInicial);
        setMascotaUsuario([]);
        setUserIDSeleccionado("");
        setCargandoCita(false);
    };

    const cerrarModal = () => {
        const modal = document.getElementById(idModal) as HTMLInputElement | null;
        if (modal) modal.checked = false;
    };

    const handleCerrar = () => {
        limpiarFormulario();
        cerrarModal();
        onClose();
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!validarErrores()) return;

        try {
            await EditarCita(citaID, form);
            toast.success("Se editó la cita con éxito");
            handleCerrar();
            onSuccess();
        } catch (error) {
            toast.error("Error al editar la cita");
            console.error(error);
        }
    };

    const nombreCliente =
        cliente.find((c) => c.userID === userIDSeleccionado)?.nombre || "";

    return (
        <div>
            <input type="checkbox" id={idModal} className="modal-toggle" />

            <div className="modal" role="dialog">
                <div className="modal-box">
                    <div className="flex justify-end m-0 p-0">
                        <button
                            type="button"
                            className="text-black cursor-pointer"
                            onClick={handleCerrar}
                        >
                            <X />
                        </button>
                    </div>

                    <div className="text-center mb-4">
                        <h2 className="font-bold text-lg">Editar Cita</h2>
                    </div>

                    {!citaID || cargandoCita ? (
                        <div className="py-8 text-center text-gray-500">
                            Cargando información...
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <fieldset className="fieldset">
                                    <legend className="fieldset-legend">Cliente</legend>
                                    <ComboBox
                                        value={nombreCliente}
                                        onChange={() => { }}
                                        options={clientesActivos.map((c) => c.nombre)}
                                        placeholder="Cliente"
                                        allowCustom={false}
                                    />
                                    <span className="label">No editable</span>
                                </fieldset>

                                <fieldset className="fieldset">
                                    <legend className="fieldset-legend">Especie</legend>
                                    <select
                                        name="tipo"
                                        className="select w-full"
                                        value={form.tipo}
                                        onChange={handleSelect}
                                    >
                                        <option value={-1}>Seleccionar Especie</option>
                                        {especies.map((e) => (
                                            <option key={e.especieID} value={e.especieID}>
                                                {e.nombre}
                                            </option>
                                        ))}
                                    </select>
                                    <span className="label">Requerido</span>
                                </fieldset>

                                <fieldset className="fieldset">
                                    <legend className="fieldset-legend">Mascota</legend>
                                    {!userIDSeleccionado ? (
                                        <p className="text-sm text-[#4C5A6D] py-2">
                                            No hay cliente asociado.
                                        </p>
                                    ) : mascotaUsuario.length === 0 ? (
                                        <p className="text-sm text-[#4C5A6D] py-2">
                                            Este cliente no tiene mascotas registradas.
                                        </p>
                                    ) : (
                                        <select
                                            name="mascotaID"
                                            className="select w-full"
                                            value={form.mascotaID}
                                            onChange={handleSelect}
                                        >
                                            <option value="">Seleccionar Mascota</option>
                                            {mascotaUsuario
                                                .filter((m) => m.estadoID === 1)
                                                .map((m) => (
                                                    <option key={m.mascotaID} value={m.mascotaID}>
                                                        {m.nombre}
                                                    </option>
                                                ))}
                                        </select>
                                    )}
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
                                        <option value={-1}>Seleccionar Servicio</option>
                                        {servicios
                                            .filter((s) => s.estado === "Activo")
                                            .map((s) => (
                                                <option key={s.servicioID} value={s.servicioID}>
                                                    {s.nombre}
                                                </option>
                                            ))}
                                    </select>
                                    <span className="label">Requerido</span>
                                </fieldset>

                                <fieldset className="fieldset md:col-span-2">
                                    <legend className="fieldset-legend">Fecha de la cita</legend>
                                    <input
                                        className="input w-full rounded-2xl"
                                        type="date"
                                        min={new Date().toISOString().slice(0, 10)}
                                        value={form.fecha ? form.fecha.slice(0, 10) : ""}
                                        onChange={(e) => {
                                            const fecha = e.target.value;
                                            setForm((prev) => ({
                                                ...prev,
                                                fecha: fecha ? `${fecha}T00:00` : "",
                                            }));
                                        }}
                                        required
                                    />
                                    <span className="label">Requerido</span>
                                </fieldset>

                                {form.fecha && form.fecha.length >= 10 && (
                                    <fieldset className="fieldset md:col-span-2">
                                        <legend className="fieldset-legend">
                                            Horario{" "}
                                            <span className="text-[#73B2D9] font-normal">
                                                ({HORARIO_CORTO})
                                            </span>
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
                                                        onClick={() =>
                                                            setForm((prev) => ({ ...prev, fecha: slot.value }))
                                                        }
                                                        className={`rounded-xl border px-2 py-2 text-xs font-medium transition-all
                                                        ${
                                                            slot.ocupado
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
                                <button type="submit" className="btn bg-[#73B2D9] rounded-2xl">
                                    Guardar cambios
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ModalEditarCita;