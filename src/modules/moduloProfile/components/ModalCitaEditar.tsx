import { X } from "lucide-react";
import { cliente } from "../../moduloClientes/utils/tableInfo";

const ModalCita = ({ idModal }: { idModal: string }) => {


    return (
        <div>
            <input type="checkbox" id={idModal} className="modal-toggle" />
            <div className="modal" role="dialog">
                <div className="modal-box">
                    <div className="text-center mb-4">
                        <h2 className="font-bold text-lg">Agregar Cita</h2>
                    </div>

                    <form >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Nombre del Cliente</legend>
                                <select
                                    name="nombre"
                                    className="select w-full"
                                >
                                    <option value={'-1'} selected>Agregar Cliente</option>
                                    {cliente.filter(c => c.estado === "Activo").map((c, i) => (
                                        <option key={i} value={c.id}>{c.nombre}</option>
                                    ))}
                                </select>
                                <span className="label">Requerido</span>
                            </fieldset>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Tipo de mascota</legend>
                                <select
                                    name="TipoMascota"
                                    className="select w-full"
                                >
                                    <option value={'-1'} selected>Agregar Mascota</option>
                                    <option value={'1'} selected>Perro</option>
                                    <option value={'2'} selected>Gato</option>
                                </select>
                                <span className="label">Requerido</span>
                            </fieldset>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Cantidad de Mascotas</legend>
                                <input className="input w-full rounded-2xl" type="number" name="CantidadMascotas" required />
                                <span className="label">Requerido</span>
                            </fieldset>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Descripcion de la Cita</legend>
                                <textarea className="textarea w-full rounded-2xl" name="descripcionCita" required></textarea>
                                <span className="label">Requerido</span>
                            </fieldset>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Fecha de la cita</legend>
                                <input className="input w-full rounded-2xl" type="datetime-local" name="fechaCita" required />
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
