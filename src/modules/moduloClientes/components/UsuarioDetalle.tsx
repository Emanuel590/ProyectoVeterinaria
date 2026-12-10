import { useEffect, useState } from "react";
import { useFetchID } from "../../../global/hooks/useFetchID";
import type { ClienteEditAdmin, infoExtra } from "../types/clientesinfo";
import type { MascotaID } from "../../moduloMascotas/types/mascota";
import { formatTelefono } from "../../../global/utils/formatTelefono";

type Props = {
    idModal: string;
    cliente: string; // id
};


const UsuarioDetalle = ({ idModal, cliente }: Props) => {
    const [mascotas, setMascotas] = useState<infoExtra[]>([]);
    const [mascotaIDSeleccionada, setMascotaIDSeleccionada] = useState<string>("");
    const [mascota, setMascota] = useState<MascotaID>();

    const {
        dataID: clienteInfo,
        loading: loadingCliente,
        refetchID: refetchCliente,
    } = useFetchID<ClienteEditAdmin>("Clientes", cliente);


    const {
        dataID: mascotasData,
        loading: loadingMascotas,
        refetchID: refetchMascotas,
    } = useFetchID<infoExtra[]>("Clientes/Mascotas", cliente);


    const { dataID: dataMascota } = useFetchID<MascotaID>("Mascotas", mascotaIDSeleccionada);



    useEffect(() => {
        if (!mascotasData) return;
        setMascotas(mascotasData);
    }, [mascotasData]);

    useEffect(() => {
        if (!dataMascota) return;
        setMascota(dataMascota);
    }, [dataMascota]);



    useEffect(() => {
        if (!cliente) return;
        refetchCliente();
        refetchMascotas();
    }, [cliente, refetchCliente, refetchMascotas]);

    const mascotasList = (mascotas ?? [])
        .map((m) => [m?.mascotaID ?? "", m?.nombreMascota ?? ""])
        .filter(([id, nombre]) => Boolean(id) && Boolean(nombre));


    const mascotaName = (mascotas ?? [])
        .map((m) => m?.nombreMascota ?? "")
        .filter((nombre) => Boolean(nombre));

    const obtenerIdMascota = (id: string) => {
        const mascota = mascotas.find((m) => m.mascotaID === id);
        setMascotaIDSeleccionada(mascota?.mascotaID ?? "");
    }









    return (
        <div>
            <input type="checkbox" id={idModal} className="modal-toggle" />
            <div className="modal" role="dialog">
                <div className="modal-box max-w-2xl">
                    <div className="text-center mb-6">
                        <h2 className="font-bold text-2xl text-blue-600">
                            Información Extra del Cliente
                        </h2>
                    </div>

                    {/* Cliente */}
                    <div className="bg-gray-50 p-4 rounded-lg shadow mb-4">
                        <h3 className="font-bold text-lg mb-3">Datos del Cliente</h3>

                        {loadingCliente && <p>Cargando cliente...</p>}


                        {clienteInfo && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <p>
                                    <span className="font-semibold">Nombre:</span>{" "}
                                    {clienteInfo.nombre} {clienteInfo.primerApellido}{" "}
                                    {clienteInfo.segundoApellido}
                                </p>

                                <p>
                                    <span className="font-semibold">Correo:</span>{" "}
                                    {clienteInfo.correo}
                                </p>

                                <p>
                                    <span className="font-semibold">Teléfono:</span>{" "}
                                    {formatTelefono(clienteInfo.telefono)}
                                </p>

                                <p>
                                    <span className="font-semibold">Fecha:</span>{" "}
                                    {clienteInfo.fecha ? String(clienteInfo.fecha) : "—"}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Mascotas */}
                    <div className="bg-gray-50 p-4 rounded-lg shadow">
                        <div className="flex items-center gap-3 mb-3">
                            <h3 className="font-bold text-lg">Mascotas</h3>
                            <h5 className="text-gray-500">{mascotaName.length}</h5>
                        </div>


                        {loadingMascotas && <p>Cargando mascotas...</p>}


                        {!loadingMascotas && mascotasList.length === 0 ? (
                            <p className="text-gray-500">Este cliente no tiene mascotas registradas.</p>
                        ) : (
                            mascotas.length > 0 && (
                                <ul className="list-disc pl-5 space-y-1">
                                    {mascotas.map((m) => (
                                        <div className="collapse bg-base-100 border-base-300 border" key={m.mascotaID} onClick={() => obtenerIdMascota(m.mascotaID)}>
                                            <input type="checkbox" />
                                            <div className="collapse-title text-blue-600 font-bold">{m.nombreMascota}</div>
                                            <div className="collapse-content text-sm">
                                                {
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                        <p>
                                                            <span className="font-semibold">Raza:</span>{" "}
                                                            {mascota?.nombreRaza}
                                                        </p>
                                                        <p>
                                                            <span className="font-semibold">Especie:</span>{" "}
                                                            {mascota?.nombreEspecie}
                                                        </p>
                                                        <p>
                                                            <span className="font-semibold">Edad:</span>{" "}
                                                            {mascota?.edad}
                                                        </p>
                                                        <p>
                                                            <span className="font-semibold">Fecha:</span>{" "}
                                                            {mascota?.fechaRegistro}
                                                        </p>
                                                        <p>
                                                            <span className="font-semibold">Estado:</span>{" "}
                                                            {mascota?.estado === "Activo" ? "Sano" : "Fallecido"}
                                                        </p>
                                                    </div>

                                                }

                                            </div>
                                        </div>
                                    ))}
                                </ul>
                            )
                        )
                        }
                    </div>

                    <div className="modal-action">
                        <label htmlFor={idModal} className="btn">
                            Cerrar
                        </label>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UsuarioDetalle;
