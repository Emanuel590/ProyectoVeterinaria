import { X } from "lucide-react";

const ModalAgregarAdministrativo = ({ idModal }: { idModal: string }) => {


    return (
        <div>
            <input type="checkbox" id={idModal} className="modal-toggle" />
            <div className="modal" role="dialog">
                <div className="modal-box">
                    <div className="text-center mb-4">
                        <h2 className="font-bold text-lg">Agregar Usuario</h2>
                    </div>

                    <form >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Nombre</legend>
                                <input className="input w-full rounded-2xl" type="text" name="nombre" required />
                                <span className="label">Requerido</span>
                            </fieldset>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Apellido</legend>
                                <input className="input w-full rounded-2xl" type="text" name="apellido" required />
                                <span className="label">Requerido</span>
                            </fieldset>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Correo</legend>
                                <input className="input w-full rounded-2xl" type="email" name="correo" required />
                                <span className="label">Requerido - @ .</span>
                            </fieldset>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Fecha de Nacimiento</legend>
                                <input className="input w-full rounded-2xl" type="datetime-local" name="fecha" required />
                                <span className="label">Requerido - mayor de 18 años</span>
                            </fieldset>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Telefono</legend>
                                <input className="input w-full rounded-2xl" type="number" name="telefono" required />
                                <span className="label">Requerido - 8 caracteres</span>
                            </fieldset>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Contraseña</legend>
                                <input className="input w-full rounded-2xl" type="password" name="contraseña" required />
                                <span className="label">Requerido - 8 caracteres</span>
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

export default ModalAgregarAdministrativo;
