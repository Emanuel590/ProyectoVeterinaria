import { useEffect } from "react";
import { useFetchID } from "../../../global/hooks/useFetchID";
import type { ClienteEditAdmin, infoExtra } from "../types/clientesinfo";

type Props = {
    idModal: string;
    cliente: string; // id
};


const UsuarioDetalle = ({ idModal, cliente }: Props) => {

    const {
        dataID: clienteInfo,
        loading: loadingCliente,
        refetchID: refetchCliente,
    } = useFetchID<ClienteEditAdmin>("Clientes", cliente);


    const {
        dataID: mascotas,
        loading: loadingMascotas,
        refetchID: refetchMascotas,
    } = useFetchID<infoExtra[]>("Clientes/Mascotas", cliente);

    useEffect(() => {
        if (!cliente) return;
        refetchCliente();
        refetchMascotas();
    }, [cliente, refetchCliente, refetchMascotas]);

    const mascotasList = (mascotas ?? [])
        .map((m) => [m?.mascotaID ?? "", m?.nombreMascota ?? ""] as const)
        .filter(([id, nombre]) => Boolean(id) && Boolean(nombre));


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
                                    {clienteInfo.telefono}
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
                        <h3 className="font-bold text-lg mb-3">Mascotas</h3>

                        {loadingMascotas && <p>Cargando mascotas...</p>}


                        {!loadingMascotas && mascotasList.length === 0 && (
                            <p className="text-gray-500">Este cliente no tiene mascotas registradas.</p>
                        )}

                        {mascotasList.length > 0 && (
                            <ul className="list-disc pl-5 space-y-1">
                                {mascotasList.map(([id, nombre]) => (
                                    <li key={id}>
                                        <span className="font-semibold cursor-pointer" onClick={() => console.log(id)}>{nombre}</span>
                                    </li>
                                ))}
                            </ul>
                        )}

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
