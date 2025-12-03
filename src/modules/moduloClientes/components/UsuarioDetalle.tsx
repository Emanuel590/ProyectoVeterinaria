import { clienteMascotas } from "../utils/tableInfo"


const ModalInfoExtraCitas = ({ idModal }: { idModal: string }) => {

    return (
        <div>
            <input type="checkbox" id={idModal} className="modal-toggle" />
            <div className="modal" role="dialog">
                <div className="modal-box">
                    <div className="text-center mb-6">
                        <h2 className="font-bold text-2xl text-blue-600">Información Extra del Cliente</h2>
                    </div>

                    <div className="">
                        <div className="bg-gray-50 p-4 rounded-lg shadow">
                            {
                                clienteMascotas.map((cliente, index) => {
                                    return (
                                        <div key={index} className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-medium">{cliente.nombre}</span>
                                                <span className="text-sm font-medium">{cliente.apellido}</span>
                                            </div>
                                            <div className="text-sm font-medium">
                                                Mascotas:  {cliente.CantidadMascotas}
                                            </div>
                                        </div>
                                    )
                                })
                            }

                        </div>


                    </div>


                    <div className="modal-action">
                        <label htmlFor={idModal} className="btn">Cerrar</label>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ModalInfoExtraCitas
