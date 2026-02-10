import { memo, useState, useEffect } from "react";
import { AlertTriangle, X, Calendar } from "lucide-react";
import { mascotasService, type VerificarCitasResponse } from "../services/mascotas.service";

const ModalConfirmarEstado = memo(
  ({
    mascota,
    accion,
    onConfirmar,
  }: {
    mascota: any | null;
    accion: "Activar" | "Inactivar" | null;
    onConfirmar?: () => void;
  }) => {
    const [fechaFallecimiento, setFechaFallecimiento] = useState("");
    const [causa, setCausa] = useState("");
    const [verificandoCitas, setVerificandoCitas] = useState(false);
    const [citasInfo, setCitasInfo] = useState<VerificarCitasResponse | null>(null);
    const [errorVerificacion, setErrorVerificacion] = useState<string | null>(null);

    // Verificar citas cuando se abre el modal para inactivar
    useEffect(() => {
      if (!mascota || accion !== "Inactivar") {
        setCitasInfo(null);
        setErrorVerificacion(null);
        return;
      }

      const verificarCitas = async () => {
        try {
          setVerificandoCitas(true);
          setErrorVerificacion(null);
          const resultado = await mascotasService.verificarCitasAntesDeBaja(mascota.clienteId);
          setCitasInfo(resultado);
        } catch (error) {
          console.error('Error al verificar citas:', error);
          setErrorVerificacion('No se pudo verificar las citas del cliente');
          setCitasInfo(null);
        } finally {
          setVerificandoCitas(false);
        }
      };

      verificarCitas();
    }, [mascota, accion]);

    const handleConfirmar = () => {
      if (!mascota) return;

      // MAS-006: Validar que no tenga citas activas antes de dar de baja
      if (accion === "Inactivar" && citasInfo?.tieneCitasActivas) {
        alert('⚠️ No se puede dar de baja la mascota porque el cliente tiene citas activas. Por favor, cancele o reagende las citas antes de continuar.');
        return;
      }

      if (accion === "Inactivar" && causa) {
        // MASE-003: Marcar como fallecida
        alert(
          `Mascota "${mascota.nombre}" marcada como Fallecida.\nFecha: ${fechaFallecimiento}\nCausa: ${causa}\n\nEl historial clínico se preservará para referencia.`
        );
      } else {
        alert(
          `Mascota "${mascota.nombre}" ${
            accion === "Activar" ? "reactivada" : "inactivada"
          } exitosamente.`
        );
      }

      // Ejecutar callback si existe
      if (onConfirmar) {
        onConfirmar();
      }

      // Cerrar modal
      const modal = document.getElementById(
        "modal-confirmar-estado"
      ) as HTMLInputElement;
      if (modal) modal.checked = false;
    };

    return (
      <>
        <input
          type="checkbox"
          id="modal-confirmar-estado"
          className="modal-toggle"
        />
        <div className="modal" role="dialog">
          <div className="modal-box max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-[#263238]">
                Confirmar {accion}
              </h3>
              <label
                htmlFor="modal-confirmar-estado"
                className="cursor-pointer"
              >
                <X className="w-5 h-5" />
              </label>
            </div>

            <div className="flex items-start gap-3 text-red-700 bg-red-50 p-3 rounded border border-red-200 mb-4">
              <AlertTriangle className="w-5 h-5 mt-0.5" />
              <p>
                ¿Seguro que deseas {accion?.toLowerCase()} la ficha de{" "}
                <strong>{mascota?.nombre}</strong>?
              </p>
            </div>

            {/* MAS-006: Advertencia de citas activas */}
            {accion === "Inactivar" && verificandoCitas && (
              <div className="flex items-center gap-2 text-blue-700 bg-blue-50 p-3 rounded border border-blue-200 mb-4">
                <div className="loading loading-spinner loading-sm"></div>
                <p>Verificando citas activas...</p>
              </div>
            )}

            {accion === "Inactivar" && !verificandoCitas && citasInfo?.tieneCitasActivas && (
              <div className="flex flex-col gap-2 text-yellow-700 bg-yellow-50 p-3 rounded border border-yellow-200 mb-4">
                <div className="flex items-start gap-2">
                  <Calendar className="w-5 h-5 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-semibold">⚠️ El cliente tiene {citasInfo.citas?.length || 0} cita(s) activa(s)</p>
                    <p className="text-sm mt-1">Debe cancelar o reagendar las citas antes de dar de baja.</p>
                    {citasInfo.citas && citasInfo.citas.length > 0 && (
                      <ul className="text-sm mt-2 space-y-1">
                        {citasInfo.citas.map((cita, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            • {cita.nombreServicio} - {new Date(cita.fecha).toLocaleDateString('es-CR')}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            )}

            {accion === "Inactivar" && !verificandoCitas && !citasInfo?.tieneCitasActivas && citasInfo !== null && (
              <div className="flex items-center gap-2 text-green-700 bg-green-50 p-3 rounded border border-green-200 mb-4">
                <p>✅ No hay citas activas. Puede proceder con la baja.</p>
              </div>
            )}

            {errorVerificacion && (
              <div className="flex items-start gap-2 text-red-700 bg-red-50 p-3 rounded border border-red-200 mb-4">
                <AlertTriangle className="w-5 h-5 mt-0.5" />
                <p>{errorVerificacion}</p>
              </div>
            )}

            {/* MASE-003: Campos para marcar como fallecida */}
            {accion === "Inactivar" && (
              <div className="space-y-3 mb-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">
                      ¿Marcar como fallecida? (Opcional)
                    </span>
                  </label>
                  <input
                    type="date"
                    className="input input-bordered input-sm"
                    value={fechaFallecimiento}
                    onChange={(e) => setFechaFallecimiento(e.target.value)}
                    placeholder="Fecha de fallecimiento"
                  />
                </div>
                {fechaFallecimiento && (
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Causa</span>
                    </label>
                    <textarea
                      className="textarea textarea-bordered"
                      rows={2}
                      value={causa}
                      onChange={(e) => setCausa(e.target.value)}
                      placeholder="Ingrese la causa del fallecimiento..."
                    />
                  </div>
                )}
              </div>
            )}

            <div className="modal-action">
              <button
                type="button"
                className="btn btn-error"
                onClick={handleConfirmar}
                disabled={verificandoCitas || (accion === "Inactivar" && citasInfo?.tieneCitasActivas)}
              >
                {verificandoCitas ? 'Verificando...' : 'Confirmar'}
              </button>
              <label htmlFor="modal-confirmar-estado" className="btn">
                Cancelar
              </label>
            </div>
          </div>
        </div>
      </>
    );
  }
);

ModalConfirmarEstado.displayName = "ModalConfirmarEstado";
export default ModalConfirmarEstado;
