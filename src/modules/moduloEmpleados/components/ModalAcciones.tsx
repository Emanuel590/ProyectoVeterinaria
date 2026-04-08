import { Calendar, Clock, X, UserCheck, UserX, Power, PowerOff, CheckCircle, AlertTriangle, ArrowUp, ArrowDown } from "lucide-react";
import { useState } from "react";
import axios from "axios";
import ModalDetalleIncapacidades from "./ModalDetalleIncapacidades";
import ModalHorario from "./ModalHorario";
import ModalAgregarHorario from "./ModalAgregarHorario";
import { useAuth } from "../../moduloLogin/components/AuthContext";

const API_URL = import.meta.env.VITE_API_URL;

type Accion = "promover" | "despedir" | "activar" | "inactivar" | "ascender" | "degradarAdmin";

type Props = {
  idModal: string;
  empleadoId: string;
  empleadoNombre: string;
  empleadoUserID: string;
  empleadoRoleID: number;
  empleadoEstado: string;
  onExitoIncapacidad: () => void;
  onRefetch: () => void;
};

export const ModalAcciones = ({
  idModal,
  empleadoId,
  empleadoNombre,
  empleadoUserID,
  empleadoRoleID,
  empleadoEstado,
  onExitoIncapacidad,
  onRefetch,
}: Props) => {
  const [modalDetalleAbierto, setModalDetalleAbierto] = useState(false);
  const [modalHorarioAbierto, setModalHorarioAbierto] = useState(false);
  const [modalAgregarHorarioAbierto, setModalAgregarHorarioAbierto] = useState(false);
  const [procesando, setProcesando] = useState(false);
  const [exito, setExito] = useState("");
  const [error, setError] = useState("");
  const [confirmando, setConfirmando] = useState<Accion | null>(null);

  const { usuario } = useAuth();
  const rolUsuario = usuario?.roleID ?? 0;

  // roleID: 1=Admin, 2=Empleado, 3=Cliente/sin rol empleado
  const esAdmin    = empleadoRoleID === 1;
  const esEmpleado = empleadoRoleID === 2;
  const estaActivo = empleadoEstado?.toLowerCase() === "activo";

  const cerrarDialogo = () => {
    const dialog = document.getElementById(idModal) as HTMLDialogElement | null;
    dialog?.close();
    setExito(""); setError(""); setConfirmando(null);
  };

  const ejecutarAccion = async (accion: Accion) => {
    setProcesando(true);
    setError("");
    try {
      if (accion === "promover") {
        await axios.put(`${API_URL}/Empleados/${empleadoUserID}/promover`);
        setExito(`${empleadoNombre} fue promovido a empleado.`);
      } else if (accion === "despedir") {
        await axios.delete(`${API_URL}/Empleados/${empleadoUserID}/despedir`);
        setExito(`${empleadoNombre} fue despedido.`);
      } else if (accion === "activar") {
        await axios.put(`${API_URL}/Empleados/${empleadoId}/estado`, { estadoID: 1 });
        setExito(`${empleadoNombre} fue activado.`);
      } else if (accion === "inactivar") {
        await axios.put(`${API_URL}/Empleados/${empleadoId}/estado`, { estadoID: 2 });
        setExito(`${empleadoNombre} fue inactivado.`);
      } else if (accion === "ascender") {
        await axios.put(`${API_URL}/Empleados/${empleadoUserID}/ascender`);
        setExito(`${empleadoNombre} fue ascendido a administrador.`);
      } else if (accion === "degradarAdmin") {
        await axios.put(`${API_URL}/Empleados/${empleadoUserID}/degradarAdmin`);
        setExito(`${empleadoNombre} fue degradado a empleado.`);
      }
      setConfirmando(null);
      onRefetch();
      setTimeout(() => { setExito(""); cerrarDialogo(); }, 1500);
    } catch (err) {
      setError(
        axios.isAxiosError(err) && err.response?.data?.message
          ? err.response.data.message
          : "Error al realizar la acción."
      );
    } finally {
      setProcesando(false);
    }
  };

  const etiquetaConfirmacion: Record<Accion, string> = {
    promover:      "promover a empleado",
    despedir:      "despedir",
    activar:       "activar",
    inactivar:     "inactivar",
    ascender:      "ascender a administrador",
    degradarAdmin: "degradar a empleado",
  };

  return (
    <>
      <dialog id={idModal} className="modal">
        <div className="modal-box max-w-sm">

          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="font-bold text-lg text-[#123553]">Acciones</h3>
              <p className="text-xs text-gray-500">{empleadoNombre}</p>
            </div>
            <button type="button" onClick={cerrarDialogo}
              className="w-8 h-8 rounded-full bg-red-100 hover:bg-red-200 flex items-center justify-center">
              <X size={16} className="text-red-600" />
            </button>
          </div>

          {/* Mensajes */}
          {exito && (
            <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-3 py-2 rounded-xl text-sm mb-3">
              <CheckCircle size={15} /> {exito}
            </div>
          )}
          {error && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-xl text-sm mb-3">
              <AlertTriangle size={15} /> {error}
            </div>
          )}

          {/* Confirmación */}
          {confirmando && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 mb-3">
              <p className="text-sm text-yellow-800 mb-2">
                <AlertTriangle size={14} className="inline mr-1" />
                ¿Confirmás <strong>{etiquetaConfirmacion[confirmando]}</strong> a <strong>{empleadoNombre}</strong>?
              </p>
              <div className="flex gap-2 justify-end">
                <button type="button" onClick={() => setConfirmando(null)} disabled={procesando}
                  className="px-3 py-1.5 rounded-xl border border-gray-200 text-xs text-gray-600 hover:bg-gray-50">
                  Cancelar
                </button>
                <button type="button" onClick={() => ejecutarAccion(confirmando)} disabled={procesando}
                  className="px-3 py-1.5 rounded-xl bg-[#30618C] text-white text-xs font-medium hover:bg-[#295579] disabled:opacity-60 flex items-center gap-1">
                  {procesando && <span className="loading loading-spinner loading-xs" />}
                  Confirmar
                </button>
              </div>
            </div>
          )}

          {/* Botones */}
          {!confirmando && !exito && (
            <div className="grid grid-cols-2 gap-2">

              {/* Horario — admin agrega, empleado ve */}
              <button type="button"
                onClick={() => {
                  cerrarDialogo();
                  if (rolUsuario === 1) setModalAgregarHorarioAbierto(true);
                  else setModalHorarioAbierto(true);
                }}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-blue-200 text-blue-600 bg-blue-50 hover:bg-blue-100 text-xs font-medium transition-colors">
                <Calendar size={15} /> {rolUsuario === 1 ? "Agregar Horario" : "Ver Horario"}
              </button>

              {/* Incapacidad — siempre */}
              <button type="button"
                onClick={() => { cerrarDialogo(); setModalDetalleAbierto(true); }}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-green-200 text-green-600 bg-green-50 hover:bg-green-100 text-xs font-medium transition-colors">
                <Clock size={15} /> Incapacidad
              </button>

              {/* Activar / Inactivar — siempre */}
              {estaActivo ? (
                <button type="button"
                  onClick={() => setConfirmando("inactivar")}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-yellow-200 text-yellow-700 bg-yellow-50 hover:bg-yellow-100 text-xs font-medium transition-colors">
                  <PowerOff size={15} /> Inactivar
                </button>
              ) : (
                <button type="button"
                  onClick={() => setConfirmando("activar")}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-green-200 text-green-700 bg-green-50 hover:bg-green-100 text-xs font-medium transition-colors">
                  <Power size={15} /> Activar
                </button>
              )}

              {/* Caso 1: sin rol empleado → Promover */}
              {!esEmpleado && !esAdmin && (
                <button type="button"
                  onClick={() => setConfirmando("promover")}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-blue-200 text-blue-700 bg-blue-50 hover:bg-blue-100 text-xs font-medium transition-colors">
                  <UserCheck size={15} /> Promover
                </button>
              )}

              {/* Caso 2: es empleado → Ascender + Despedir */}
              {esEmpleado && (
                <>
                  <button type="button"
                    onClick={() => setConfirmando("ascender")}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-purple-200 text-purple-700 bg-purple-50 hover:bg-purple-100 text-xs font-medium transition-colors">
                    <ArrowUp size={15} /> Ascender
                  </button>
                  <button type="button"
                    onClick={() => setConfirmando("despedir")}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-red-200 text-red-600 bg-red-50 hover:bg-red-100 text-xs font-medium transition-colors col-span-2">
                    <UserX size={15} /> Despedir
                  </button>
                </>
              )}

              {/* Caso 3: es admin → Degradar + Despedir */}
              {esAdmin && (
                <>
                  <button type="button"
                    onClick={() => setConfirmando("degradarAdmin")}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-orange-200 text-orange-700 bg-orange-50 hover:bg-orange-100 text-xs font-medium transition-colors">
                    <ArrowDown size={15} /> Degradar
                  </button>
                  <button type="button"
                    onClick={() => setConfirmando("despedir")}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-red-200 text-red-600 bg-red-50 hover:bg-red-100 text-xs font-medium transition-colors">
                    <UserX size={15} /> Despedir
                  </button>
                </>
              )}
            </div>
          )}

          <div className="modal-action mt-3"></div>
        </div>
      </dialog>

      <ModalDetalleIncapacidades
        isOpen={modalDetalleAbierto}
        onClose={() => { setModalDetalleAbierto(false); onExitoIncapacidad(); }}
        empleadoId={empleadoId}
        empleadoNombre={empleadoNombre}
      />
      <ModalHorario
        isOpen={modalHorarioAbierto}
        onClose={() => setModalHorarioAbierto(false)}
        empleadoId={empleadoId}
        empleadoNombre={empleadoNombre}
      />
      <ModalAgregarHorario
        isOpen={modalAgregarHorarioAbierto}
        onClose={() => setModalAgregarHorarioAbierto(false)}
        empleadoId={empleadoId}
        empleadoNombre={empleadoNombre}
        onExito={() => setModalAgregarHorarioAbierto(false)}
      />
    </>
  );
};