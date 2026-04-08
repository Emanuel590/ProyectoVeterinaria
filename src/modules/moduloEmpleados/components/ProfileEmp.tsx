import { type FormEvent, useState, useEffect } from "react";
import { Mail, Phone, Lock, User, Calendar, Clock, CheckCircle, Pencil, X } from "lucide-react";
import axios from "axios";
import { useAuth } from "../../moduloLogin/components/AuthContext";
import { useFetchID } from "../../../global/hooks/useFetchID";
import type { ClienteResponse } from "../../moduloClientes/types/clientesinfo";
import { ModalIncapacidad } from "./ModalIncapacidad";
import { ModalHorario } from "./ModalHorario";

const API_URL = import.meta.env.VITE_API_URL;

const ProfileEmp = () => {
  const { usuario } = useAuth();

  const { dataID: clienteInfo, refetchID } = useFetchID<ClienteResponse>(
    "Clientes",
    usuario?.userID ?? ""
  );

  // Obtiene el EmpleadoID real usando SP ObtenerEmpleadoIDPorUserID
  const [empleadoID, setEmpleadoID] = useState<string>("");

  useEffect(() => {
    if (!usuario?.userID) return;
    axios
      .get(`${API_URL}/Empleados/obtenerEmpleadoID?userID=${usuario.userID}`)
      .then((res) => {
        const id = res.data?.empleadoID ?? res.data?.EmpleadoID ?? "";
        setEmpleadoID(id);
      })
      .catch(() => setEmpleadoID(""));
  }, [usuario?.userID]);

  // Editar perfil
  const [editando, setEditando] = useState(false);
  const [correoEdit, setCorreoEdit] = useState("");
  const [telefonoEdit, setTelefonoEdit] = useState("");
  const [guardandoPerfil, setGuardandoPerfil] = useState(false);
  const [mensajePerfil, setMensajePerfil] = useState<string | null>(null);
  const [errorPerfil, setErrorPerfil] = useState<string | null>(null);

  useEffect(() => {
    if (clienteInfo) {
      setCorreoEdit(clienteInfo.correo ?? "");
      setTelefonoEdit(String(clienteInfo.telefono ?? ""));
    }
  }, [clienteInfo]);

  // Cambio de contraseña
  const [passActual, setPassActual] = useState("");
  const [passNueva, setPassNueva] = useState("");
  const [passConfirmacion, setPassConfirmacion] = useState("");
  const [mensajePass, setMensajePass] = useState<string | null>(null);
  const [errorPass, setErrorPass] = useState<string | null>(null);
  const [guardandoPass, setGuardandoPass] = useState(false);

  // Modales
  const [modalIncapacidadAbierto, setModalIncapacidadAbierto] = useState(false);
  const [modalHorarioAbierto, setModalHorarioAbierto] = useState(false);
  const [exitoIncapacidad, setExitoIncapacidad] = useState(false);

  const nombreCompleto = clienteInfo
    ? `${clienteInfo.nombre} ${clienteInfo.primerApellido} ${clienteInfo.segundoApellido}`
    : "Cargando...";

  const handleGuardarPerfil = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorPerfil(null);
    setMensajePerfil(null);

    if (!correoEdit.trim()) { setErrorPerfil("El correo no puede estar vacío."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correoEdit)) { setErrorPerfil("El formato del correo es inválido."); return; }
    if (!telefonoEdit.trim() || !/^\d{8}$/.test(telefonoEdit)) { setErrorPerfil("El teléfono debe tener exactamente 8 dígitos."); return; }

    try {
      setGuardandoPerfil(true);
      await axios.put(`${API_URL}/Empleados/${usuario?.userID}`, {
        correo: correoEdit,
        telefono: parseInt(telefonoEdit),
      });
      setMensajePerfil("Información actualizada correctamente.");
      setEditando(false);
      refetchID();
      setTimeout(() => setMensajePerfil(null), 4000);
    } catch (err) {
      setErrorPerfil(
        axios.isAxiosError(err) && err.response?.data?.message
          ? err.response.data.message
          : "Error al actualizar la información."
      );
    } finally {
      setGuardandoPerfil(false);
    }
  };

  const handleCancelarEdicion = () => {
    setEditando(false);
    setCorreoEdit(clienteInfo?.correo ?? "");
    setTelefonoEdit(String(clienteInfo?.telefono ?? ""));
    setErrorPerfil(null);
  };

  const handleCambiarPass = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorPass(null);
    setMensajePass(null);

    if (passNueva !== passConfirmacion) { setErrorPass("Las contraseñas no coinciden."); return; }
    if (passNueva.length < 8) { setErrorPass("Mínimo 8 caracteres."); return; }
    if (!/[A-Z]/.test(passNueva)) { setErrorPass("Debe tener al menos una mayúscula."); return; }
    if (!/[0-9]/.test(passNueva)) { setErrorPass("Debe tener al menos un número."); return; }

    try {
      setGuardandoPass(true);
      await axios.put(`${API_URL}/Clientes/${usuario?.userID}/cambiar-contrasena`, {
        contrasenaActual: passActual,
        contrasenaNueva: passNueva,
      });
      setMensajePass("Contraseña actualizada correctamente.");
      setPassActual(""); setPassNueva(""); setPassConfirmacion("");
      setTimeout(() => setMensajePass(null), 4000);
    } catch (err) {
      setErrorPass(
        axios.isAxiosError(err) && err.response?.data?.message
          ? err.response.data.message
          : "Error al cambiar la contraseña."
      );
    } finally {
      setGuardandoPass(false);
    }
  };

  const handleExitoIncapacidad = () => {
    setModalIncapacidadAbierto(false);
    setExitoIncapacidad(true);
    setTimeout(() => setExitoIncapacidad(false), 4000);
  };

  return (
    <div className="w-full">

      {/* Banner */}
      <div className="bg-gradient-to-r from-[#30618C] to-[#3E7FB0] px-8 py-6 flex items-center gap-5">
        <div className="w-16 h-16 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center">
          <User size={30} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">{nombreCompleto}</h1>
          <p className="text-blue-100 text-sm mt-0.5">Mi perfil de empleado</p>
        </div>
      </div>

      <div className="px-8 py-6 space-y-6">

        {exitoIncapacidad && (
          <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm">
            <CheckCircle className="w-4 h-4 shrink-0" />
            Incapacidad registrada. Tu estado ha sido actualizado a Baja Temporal.
          </div>
        )}
        {mensajePerfil && (
          <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm">
            <CheckCircle className="w-4 h-4 shrink-0" />
            {mensajePerfil}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Columna izquierda */}
          <div className="space-y-5">

            {/* Información personal */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-[#123553]">Información personal</h2>
                {!editando && (
                  <button type="button" onClick={() => setEditando(true)}
                    className="flex items-center gap-1 text-xs text-[#30618C] hover:text-[#295579]">
                    <Pencil size={13} /> Editar
                  </button>
                )}
              </div>

              {!editando ? (
                <div className="space-y-3">
                  <div className="pb-3 border-b border-gray-100">
                    <p className="text-xs text-gray-400 mb-0.5">Nombre completo</p>
                    <p className="text-sm font-semibold text-[#123553]">{nombreCompleto}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail size={14} className="text-[#30618C] shrink-0" />
                    <div>
                      <p className="text-xs text-gray-400">Correo</p>
                      <p className="text-sm text-gray-700">{clienteInfo?.correo ?? "—"}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={14} className="text-[#30618C] shrink-0" />
                    <div>
                      <p className="text-xs text-gray-400">Teléfono</p>
                      <p className="text-sm text-gray-700">{clienteInfo?.telefono ?? "—"}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleGuardarPerfil} className="space-y-3">
                  <div className="pb-3 border-b border-gray-100">
                    <p className="text-xs text-gray-400 mb-0.5">Nombre completo</p>
                    <p className="text-sm font-semibold text-[#123553]">{nombreCompleto}</p>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-500 flex items-center gap-1">
                      <Mail size={12} className="text-[#30618C]" /> Correo
                    </label>
                    <input type="email" value={correoEdit}
                      onChange={(e) => setCorreoEdit(e.target.value)} required
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0]" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-500 flex items-center gap-1">
                      <Phone size={12} className="text-[#30618C]" /> Teléfono
                    </label>
                    <input type="tel" value={telefonoEdit}
                      onChange={(e) => setTelefonoEdit(e.target.value)}
                      required maxLength={8} placeholder="88888888"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0]" />
                  </div>
                  {errorPerfil && (
                    <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-2 py-1">
                      {errorPerfil}
                    </p>
                  )}
                  <div className="flex gap-2 pt-1">
                    <button type="submit" disabled={guardandoPerfil}
                      className="flex-1 py-2 rounded-xl bg-[#30618C] text-white text-xs font-medium hover:bg-[#295579] disabled:opacity-60">
                      {guardandoPerfil ? "Guardando..." : "Guardar"}
                    </button>
                    <button type="button" onClick={handleCancelarEdicion}
                      className="flex items-center justify-center px-3 py-2 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50">
                      <X size={14} />
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Acciones rápidas */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="text-sm font-semibold text-[#123553] mb-4">Acciones rápidas</h2>
              <div className="space-y-2">

                {/* CA-1/2/3: Abre ModalHorario con calendario real, solicitud y días libres */}
                <button type="button"
                  onClick={() => setModalHorarioAbierto(true)}
                  disabled={!empleadoID}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border border-blue-200 text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed">
                  <Calendar className="w-4 h-4 shrink-0" />
                  Mi Horario
                </button>

                <button type="button"
                  onClick={() => setModalIncapacidadAbierto(true)}
                  disabled={!empleadoID}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border border-green-200 text-green-600 bg-green-50 hover:bg-green-100 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed">
                  <Clock className="w-4 h-4 shrink-0" />
                  Registrar Incapacidad
                </button>
              </div>
            </div>
          </div>

          {/* Columna derecha — cambiar contraseña */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="text-sm font-semibold text-[#123553] flex items-center gap-2 mb-4">
                <Lock size={16} className="text-[#30618C]" />
                Cambiar contraseña
              </h2>
              <form onSubmit={handleCambiarPass} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-gray-500">Contraseña actual</label>
                    <input type="password" required value={passActual}
                      onChange={(e) => setPassActual(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-gray-500">Nueva contraseña</label>
                    <input type="password" required value={passNueva}
                      onChange={(e) => setPassNueva(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-gray-500">Confirmar contraseña</label>
                    <input type="password" required value={passConfirmacion}
                      onChange={(e) => setPassConfirmacion(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0]" />
                  </div>
                </div>
                <p className="text-xs text-gray-400">Mínimo 8 caracteres, una mayúscula y un número.</p>
                {errorPass && (
                  <div className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">{errorPass}</div>
                )}
                {mensajePass && (
                  <div className="text-xs text-green-700 bg-green-50 border border-green-200 rounded-xl px-3 py-2">{mensajePass}</div>
                )}
                <div className="flex justify-end">
                  <button type="submit" disabled={guardandoPass}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#30618C] text-white text-sm font-medium hover:bg-[#295579] disabled:opacity-60">
                    {guardandoPass ? "Actualizando..." : "Actualizar contraseña"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Modal horario completo: CA-1 calendario, CA-2 solicitar cambio, CA-3 días libres */}
      <ModalHorario
        isOpen={modalHorarioAbierto}
        onClose={() => setModalHorarioAbierto(false)}
        empleadoId={empleadoID}
        empleadoNombre={nombreCompleto}
      />

      {/* Modal registrar incapacidad */}
      <ModalIncapacidad
        isOpen={modalIncapacidadAbierto}
        onClose={() => setModalIncapacidadAbierto(false)}
        empleadoId={empleadoID}
        empleadoNombre={nombreCompleto}
        onExito={handleExitoIncapacidad}
      />
    </div>
  );
};

export default ProfileEmp;