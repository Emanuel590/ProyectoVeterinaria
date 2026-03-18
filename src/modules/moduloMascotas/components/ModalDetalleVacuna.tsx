import { memo } from "react";
import { Calendar, CalendarClock, Syringe, User } from "lucide-react";
import type { VacunaResponse } from "../../moduloVacunas/types/vacunas";

const ModalDetalleVacuna = memo(({ vacuna }: { vacuna: VacunaResponse | null }) => (
  <div>
    <input type="checkbox" id="modal-detalle-vacuna" className="modal-toggle" />
    <div className="modal modal-bottom sm:modal-middle">
      <div className="modal-box max-w-3xl">
        <h3 className="text-2xl font-bold text-[#263238] mb-4">
          Detalle de Vacuna
        </h3>
        <label
          htmlFor="modal-detalle-vacuna"
          className="btn btn-sm btn-circle absolute right-2 top-2"
        >
          ✕
        </label>
        {vacuna && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              {/* Columna Izquierda */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Syringe className="text-purple-600 mt-1" size={20} />
                  <div>
                    <p className="text-sm text-gray-500">Tipo de Vacuna</p>
                    <p className="font-semibold">{vacuna.tipoVacunaNombre}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Calendar className="text-blue-600 mt-1" size={20} />
                  <div>
                    <p className="text-sm text-gray-500">Fecha de Aplicación</p>
                    <p className="font-semibold">{new Date(vacuna.fechaAplicacion).toLocaleDateString('es-CR')}</p>
                  </div>
                </div>
              </div>

              {/* Columna Derecha */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CalendarClock className="text-green-600 mt-1" size={20} />
                  <div>
                    <p className="text-sm text-gray-500">Próxima Dosis</p>
                    <p className="font-semibold">{new Date(vacuna.proximaAplicacion).toLocaleDateString('es-CR')}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <User className="text-indigo-600 mt-1" size={20} />
                  <div>
                    <p className="text-sm text-gray-500">Veterinario</p>
                    <p className="font-semibold">{vacuna.nombreEmpleado}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-action">
              <label htmlFor="modal-detalle-vacuna" className="btn btn-ghost">
                Cerrar
              </label>
            </div>
          </>
        )}
      </div>
    </div>
  </div>
));

ModalDetalleVacuna.displayName = "ModalDetalleVacuna";

export default ModalDetalleVacuna;
