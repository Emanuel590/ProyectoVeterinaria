import { memo, useState, useEffect } from "react";
import { Edit, Paperclip, Save } from "lucide-react";
import type { HistorialClinico } from "../types/mascota";

const ModalDetalleHistorial = memo(
  ({ historial }: { historial: HistorialClinico | null }) => {
    const [editando, setEditando] = useState(false);
    const [datos, setDatos] = useState<Partial<HistorialClinico>>({});

    useEffect(() => {
      if (historial) {
        setDatos({
          diagnostico: historial.diagnostico,
          peso: historial.peso,
          temperatura: historial.temperatura,
          observaciones: historial.observaciones,
          archivos: historial.archivos || [],
        });
      }
      setEditando(false);
    }, [historial]);

    const handleGuardar = () => {
      if (!historial) return;
      alert(
        `Historial ${historial.id} actualizado:\nPeso: ${
          datos.peso || "N/A"
        } kg\nTemp: ${datos.temperatura || "N/A"}°C`
      );
      setEditando(false);
    };

    return (
      <div>
        <input
          type="checkbox"
          id="modal-detalle-historial"
          className="modal-toggle"
        />
        <div className="modal modal-bottom sm:modal-middle">
          <div className="modal-box max-w-2xl">
            <h3 className="text-lg font-bold text-[#263238] flex items-center gap-2">
              Detalle de Historial Clínico
              {!editando && (
                <button
                  onClick={() => setEditando(true)}
                  className="btn btn-xs btn-ghost text-blue-600"
                  title="Editar historial"
                >
                  <Edit size={14} />
                </button>
              )}
            </h3>
            <label
              htmlFor="modal-detalle-historial"
              className="btn btn-sm btn-circle absolute right-2 top-2"
            >
              ✕
            </label>
            {historial && (
              <div className="py-4 space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-500">Tipo</p>
                    <p className="text-base text-[#263238]">{historial.tipo}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-500">Fecha</p>
                    <p className="text-base text-[#263238]">
                      {historial.fecha}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-500">
                    Diagnóstico
                  </p>
                  {editando ? (
                    <input
                      type="text"
                      className="input input-bordered input-sm w-full mt-1"
                      value={datos.diagnostico || ""}
                      onChange={(e) =>
                        setDatos((prev) => ({
                          ...prev,
                          diagnostico: e.target.value,
                        }))
                      }
                    />
                  ) : (
                    <p className="text-base text-[#263238]">
                      {historial.diagnostico}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-500">
                      Peso (kg)
                    </p>
                    {editando ? (
                      <input
                        type="number"
                        step="0.1"
                        className="input input-bordered input-sm w-full mt-1"
                        value={datos.peso || ""}
                        onChange={(e) =>
                          setDatos((prev) => ({
                            ...prev,
                            peso: parseFloat(e.target.value),
                          }))
                        }
                        placeholder="Ej: 5.5"
                      />
                    ) : (
                      <p className="text-base text-[#263238]">
                        {historial.peso ? `${historial.peso} kg` : "N/A"}
                      </p>
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-500">
                      Temperatura (°C)
                    </p>
                    {editando ? (
                      <input
                        type="number"
                        step="0.1"
                        className="input input-bordered input-sm w-full mt-1"
                        value={datos.temperatura || ""}
                        onChange={(e) =>
                          setDatos((prev) => ({
                            ...prev,
                            temperatura: parseFloat(e.target.value),
                          }))
                        }
                        placeholder="Ej: 38.5"
                      />
                    ) : (
                      <p className="text-base text-[#263238]">
                        {historial.temperatura
                          ? `${historial.temperatura}°C`
                          : "N/A"}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-500">
                    Observaciones
                  </p>
                  {editando ? (
                    <textarea
                      className="textarea textarea-bordered w-full mt-1"
                      rows={3}
                      value={datos.observaciones || ""}
                      onChange={(e) =>
                        setDatos((prev) => ({
                          ...prev,
                          observaciones: e.target.value,
                        }))
                      }
                      placeholder="Observaciones adicionales..."
                    />
                  ) : (
                    <p className="text-base text-[#263238]">
                      {historial.observaciones || "Sin observaciones"}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-sm font-semibold text-gray-500">
                      Archivos Adjuntos
                    </p>
                    <button
                      disabled
                      className="btn btn-xs btn-disabled gap-1"
                      title="Función disponible en versión completa"
                    >
                      <Paperclip size={14} /> Adjuntar
                    </button>
                  </div>
                  {datos.archivos && datos.archivos.length > 0 ? (
                    <ul className="list-disc list-inside space-y-1">
                      {datos.archivos.map((archivo, idx) => (
                        <li
                          key={idx}
                          className="text-sm text-blue-600 hover:underline cursor-pointer"
                        >
                          {archivo}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-gray-400 italic">
                      Sin archivos adjuntos
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-500">
                    Veterinario
                  </p>
                  <p className="text-base text-[#263238]">
                    {historial.veterinario}
                  </p>
                </div>
              </div>
            )}
            <div className="modal-action">
              {editando ? (
                <>
                  <button
                    onClick={() => setEditando(false)}
                    className="btn btn-ghost"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleGuardar}
                    className="btn btn-primary gap-2"
                  >
                    <Save size={16} /> Guardar Cambios
                  </button>
                </>
              ) : (
                <label htmlFor="modal-detalle-historial" className="btn">
                  Cerrar
                </label>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }
);

ModalDetalleHistorial.displayName = "ModalDetalleHistorial";

export default ModalDetalleHistorial;
