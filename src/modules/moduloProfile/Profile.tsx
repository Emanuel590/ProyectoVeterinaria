import { type FormEvent, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Phone, Lock, User, LogOut, PawPrint, Cat, Bone, Dog, CirclePlus, ChevronRight } from "lucide-react";
import { useFetchID } from "../../global/hooks/useFetchID";
import type { ClienteResponse } from "../../services/clientes.service";
import { useAuth } from "../moduloLogin/components/AuthContext";
import { EditarContrasenaAsync, EditarCorreoAsync, EditarTelefonoAsync } from "./services/Profile.Service";
import type { MascotaAPIResponse } from "../moduloMascotas/services/mascotas.service";
import { formatFecha } from "../../global/utils/formatFecha";
import BtnAgregar from "../../global/components/BTN/BtnAgregar";
import ModalRegistrarMascotaPerfil from "./components/ModalRegistrarMascotaPerfil";
import ModalEditarMascota from "../moduloMascotas/components/ModalEditarMascota";
import type { Mascota } from "../moduloMascotas/types/mascota";

interface ProfileFormErrors {
  correo?: string;
  telefono?: string;
}

interface PassFormErrors {
  passNueva?: string;
  passConfirmacion?: string;
}

const Profile = () => {
  const navigate = useNavigate();
  const { logout, usuario } = useAuth();

  const { dataID: clienteInfo } = useFetchID<ClienteResponse>(
    "Clientes",
    usuario?.userID ?? ""
  );


  const { dataID: mascotasInfo, refetchID: recargarMascotas } = useFetchID<MascotaAPIResponse[]>("Mascotas/usuario", usuario?.userID ?? "");

  // --- Estado del formulario de perfil ---
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [profileErrors, setProfileErrors] = useState<ProfileFormErrors>({});
  const [mensajePerfil, setMensajePerfil] = useState<string | null>(null);
  const [loadingPerfil, setLoadingPerfil] = useState(false);
  const [mascotasUsuario, setMascotasUsuario] = useState<MascotaAPIResponse[]>([]);
  const [mascotaSeleccionada, setMascotaSeleccionada] = useState<Mascota | null>(null);

  // --- Estado del formulario de contraseña ---
  const [passActual, setPassActual] = useState("");
  const [passNueva, setPassNueva] = useState("");
  const [passConfirmacion, setPassConfirmacion] = useState("");
  const [passErrors, setPassErrors] = useState<PassFormErrors>({});
  const [mensajePass, setMensajePass] = useState<string | null>(null);
  const [errorPass, setErrorPass] = useState<string | null>(null);

  // Precarga los datos cuando llegan del fetch
  useEffect(() => {
    if (clienteInfo) {
      setCorreo(clienteInfo.correo ?? "");
      setTelefono(String(clienteInfo.telefono ?? ""));
    }
  }, [clienteInfo]);

  useEffect(() => {
    if (mascotasInfo) {
      setMascotasUsuario(mascotasInfo);
    }
  }, [mascotasInfo]);

  // --- Validación de perfil ---
  const validatePerfil = (): boolean => {
    const errors: ProfileFormErrors = {};

    if (telefono.replace(/\D/g, "").length !== 8) {
      errors.telefono = "El teléfono debe tener exactamente 8 dígitos.";
    }

    setProfileErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // --- Validación de contraseña ---
  const validatePass = (): boolean => {
    const errors: PassFormErrors = {};

    const passwordRegex = /^(?=.*\d).{4,}$/;
    if (!passwordRegex.test(passNueva)) {
      errors.passNueva = "Mínimo 4 caracteres y al menos un número.";
    }

    if (passNueva !== passConfirmacion) {
      errors.passConfirmacion = "Las contraseñas no coinciden.";
    }

    setPassErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleActualizarPerfil = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setProfileErrors({});
    setMensajePerfil(null);

    if (!validatePerfil()) return;

    setLoadingPerfil(true);
    try {
      await EditarTelefonoAsync(usuario!.userID, { telefono: +telefono });

      await EditarCorreoAsync(usuario!.userID, { correo });

      setMensajePerfil("Perfil actualizado correctamente.");
      setTimeout(() => setMensajePerfil(null), 4000);
    } catch (err: any) {
      const message = err?.response?.data?.message ?? err?.message ?? "";
      const status = err?.response?.status;

      if (
        status === 409 ||
        message.toLowerCase().includes("correo") ||
        message.toLowerCase().includes("email") ||
        message.toLowerCase().includes("duplicate") ||
        message.toLowerCase().includes("ya existe")
      ) {
        setProfileErrors({ correo: "Este correo ya está registrado por otro usuario." });
      } else {
        setProfileErrors({ correo: "Error al actualizar. Intente de nuevo." });
      }
    } finally {
      setLoadingPerfil(false);
    }
  };

  const handleCambiarPass = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPassErrors({});
    setErrorPass(null);
    setMensajePass(null);

    if (!validatePass()) return;

    try {
      await EditarContrasenaAsync(usuario!.userID, {
        contrasenaHASH: passActual,
        nuevaContrasena: passNueva,
      });

      setMensajePass("Contraseña actualizada correctamente.");
      setPassActual("");
      setPassNueva("");
      setPassConfirmacion("");
      setTimeout(() => setMensajePass(null), 4000);
    } catch (err: any) {
      const message = err?.response?.data?.message ?? err?.message ?? "";
      const status = err?.response?.status;

      if (status === 401 || message.toLowerCase().includes("actual") || message.toLowerCase().includes("incorrecta")) {
        setErrorPass("La contraseña actual es incorrecta.");
      } else {
        setErrorPass("Error al cambiar la contraseña. Intente de nuevo.");
      }
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };


  const nombreCompleto = clienteInfo?.nombreCompleto ?? `${clienteInfo?.nombre ?? ""} ${clienteInfo?.primerApellido ?? ""} ${clienteInfo?.segundoApellido ?? ""}`.trim();

  return (
    <main className="bg-[#F5F7FB] min-h-screen pt-6 pb-12">
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[#E3EFFB] border border-[#C7D8EE] flex items-center justify-center shadow-sm">
              <User size={26} className="text-[#30618C]" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-semibold text-[#123553]">
                {nombreCompleto || "Mi Perfil"}
              </h1>
              <p className="text-xs sm:text-sm text-[#4C5A6D]">
                Visualiza y actualiza tu información personal registrada en la veterinaria.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-[#B42318] text-xs sm:text-sm font-medium border border-[#F4C7C4] shadow-sm hover:bg-[#FDECEC] transition-colors"
          >
            <LogOut size={16} />
            Cerrar sesión
          </button>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1.2fr,1fr] items-start">
          {/* Información del cliente */}
          <section className="bg-white rounded-3xl shadow-md border border-[#D5E2F5] px-5 sm:px-7 py-6 sm:py-7">
            <h2 className="text-sm font-semibold text-[#123553] mb-2">
              Información del cliente
            </h2>
            <p className="text-xs sm:text-sm text-[#4C5A6D] mb-4">
              Aquí podés ver y actualizar el correo y teléfono registrados.
            </p>

            <div className="mb-4 pb-4 border-b border-[#E1E7F3]">
              <p className="text-xs font-medium text-[#8893A8] mb-1">Nombre completo</p>
              <p className="text-sm sm:text-base font-semibold text-[#123553]">
                {nombreCompleto || "—"}
              </p>
            </div>

            <form onSubmit={handleActualizarPerfil} className="space-y-4">
              {/* Correo */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[#4C5A6D] flex items-center gap-1.5">
                  <Mail size={14} className="text-[#30618C]" />
                  Correo electrónico
                </label>
                <input
                  type="email"
                  required
                  value={correo}
                  onChange={(e) => {
                    setCorreo(e.target.value);
                    setProfileErrors(prev => ({ ...prev, correo: undefined }));
                  }}
                  className={`w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] focus:border-[#3E7FB0] bg-[#F8FAFF] ${profileErrors.correo ? "border-red-400" : "border-[#CED9EC]"
                    }`}
                  placeholder="tu.correo@ejemplo.com"
                />
                {profileErrors.correo && (
                  <p className="text-xs text-red-500">{profileErrors.correo}</p>
                )}
              </div>

              {/* Teléfono */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[#4C5A6D] flex items-center gap-1.5">
                  <Phone size={14} className="text-[#30618C]" />
                  Teléfono
                </label>
                <input
                  type="tel"
                  required
                  value={telefono}
                  onChange={(e) => {
                    setTelefono(e.target.value);
                    setProfileErrors(prev => ({ ...prev, telefono: undefined }));
                  }}
                  className={`w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] focus:border-[#3E7FB0] bg-[#F8FAFF] ${profileErrors.telefono ? "border-red-400" : "border-[#CED9EC]"
                    }`}
                  placeholder="88001234"
                />
                {profileErrors.telefono
                  ? <p className="text-xs text-red-500">{profileErrors.telefono}</p>
                  : <p className="text-xs text-gray-400">Debe tener exactamente 8 dígitos.</p>
                }
              </div>

              {mensajePerfil && (
                <div className="text-xs text-[#1B6E3F] bg-[#E0F5EA] border border-[#B5E2C8] rounded-xl px-3 py-2">
                  {mensajePerfil}
                </div>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={loadingPerfil}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3E7FB0] text-white text-xs sm:text-sm font-medium shadow-md hover:bg-[#356e97] hover:shadow-lg transition-all disabled:opacity-60"
                >
                  {loadingPerfil ? "Guardando..." : "Guardar cambios"}
                </button>
              </div>
            </form>
          </section>

          {/* Cambiar contraseña */}
          <aside className="space-y-5">
            <section className="bg-white rounded-3xl shadow-md border border-[#D5E2F5] px-5 sm:px-6 py-5">
              <h2 className="text-sm font-semibold text-[#123553] flex items-center gap-2 mb-2">
                <Lock size={18} className="text-[#30618C]" />
                Cambiar contraseña
              </h2>
              <p className="text-xs sm:text-sm text-[#4C5A6D] mb-3">
                Ingresá tu contraseña actual y luego la nueva dos veces para confirmar.
              </p>

              <form onSubmit={handleCambiarPass} className="space-y-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#4C5A6D]">Contraseña actual</label>
                  <input
                    type="password"
                    required
                    value={passActual}
                    onChange={(e) => setPassActual(e.target.value)}
                    className="w-full rounded-xl border border-[#CED9EC] bg-[#F8FAFF] px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0]"
                  />
                  <Link
                    to={`/recuperar-contrasena?correo=${encodeURIComponent(correo || usuario?.correo || "")}`}
                    className="inline-block text-xs text-[#30618C] hover:underline"
                  >
                    ¿No te acordás de tu contraseña actual? Recuperala con un código
                  </Link>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#4C5A6D]">Nueva contraseña</label>
                  <input
                    type="password"
                    required
                    value={passNueva}
                    onChange={(e) => {
                      setPassNueva(e.target.value);
                      setPassErrors(prev => ({ ...prev, passNueva: undefined }));
                    }}
                    className={`w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-[#F8FAFF] ${passErrors.passNueva ? "border-red-400" : "border-[#CED9EC]"
                      }`}
                  />
                  {passErrors.passNueva
                    ? <p className="text-xs text-red-500">{passErrors.passNueva}</p>
                    : <p className="text-xs text-gray-400">Mínimo 4 caracteres y un número.</p>
                  }
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#4C5A6D]">Confirmar nueva contraseña</label>
                  <input
                    type="password"
                    required
                    value={passConfirmacion}
                    onChange={(e) => {
                      setPassConfirmacion(e.target.value);
                      setPassErrors(prev => ({ ...prev, passConfirmacion: undefined }));
                    }}
                    className={`w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#3E7FB0] bg-[#F8FAFF] ${passErrors.passConfirmacion ? "border-red-400" : "border-[#CED9EC]"
                      }`}
                  />
                  {passErrors.passConfirmacion && (
                    <p className="text-xs text-red-500">{passErrors.passConfirmacion}</p>
                  )}
                </div>

                {errorPass && (
                  <div className="text-xs text-[#8B1B1B] bg-[#FCEAEA] border border-[#F1C3C3] rounded-xl px-3 py-2">
                    {errorPass}
                  </div>
                )}
                {mensajePass && (
                  <div className="text-xs text-[#1B6E3F] bg-[#E0F5EA] border border-[#B5E2C8] rounded-xl px-3 py-2">
                    {mensajePass}
                  </div>
                )}

                <div className="pt-1 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#30618C] text-white text-xs sm:text-sm font-medium shadow-md hover:bg-[#295579] transition-all"
                  >
                    Actualizar contraseña
                  </button>
                </div>
              </form>
            </section>
          </aside>
        </div>
        <div>
          <header>
            <h2 className="text-2xl font-semibold text-[#123553] m-4 mb-0 flex items-center gap-2">
              Tus Mascotas <PawPrint size={24} className="text-[#30618C] font-bold" />
            </h2>
            <p className="text-xs sm:text-sm text-[#4C5A6D] ml-4">
              Aquí podés ver, agregar y actualizar tus mascotas registradas.
            </p>
          </header>
          <section>
            {
              mascotasUsuario.length <= 0 ?
                <>
                  <div className="text-center text-xs text-[#4C5A6D] bg-[#F8FAFF] border border-[#D5E2F5] rounded-xl px-3 py-2 mt-4">
                    No tienes mascotas registradas.
                  </div>
                  <div className="flex items-center justify-end mt-4">
                    <BtnAgregar
                      icon={<CirclePlus />}
                      title="Agregar Mascota"
                      color="#30618C"
                      modalName="modal-registrar-mascota-perfil"
                    />
                  </div>
                </>
                :
                <>
                  <div className="bg-white rounded-3xl shadow-md border border-[#D5E2F5] px-4 py-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {mascotasUsuario.map((mascota) => (
                        <div key={mascota.mascotaID} className="card bg-base-100 shadow-sm border-t-4 border-[#3E7FB0]">
                          <div className="card-body p-4">
                            <h2 className="card-title text-xl font-bold text-[#123553]">
                              <Bone size={18} /> {mascota.nombre}
                            </h2>
                            <div className="flex flex-wrap gap-2">
                              <span className="inline-flex items-center gap-1 text-xs font-semibold tracking-wide uppercase text-[#30618C] bg-[#E3EFFB] px-2 py-1 rounded-full">
                                <Dog size={13} />
                                {mascota.nombreEspecie}
                              </span>
                              <span className="inline-flex items-center gap-1 text-xs font-semibold tracking-wide uppercase text-[#30618C] bg-[#E3EFFB] px-2 py-1 rounded-full">
                                <Cat size={13} />
                                {mascota.nombreRaza}
                              </span>
                            </div>
                            <p className="text-xs text-[#4C5A6D] flex items-center"><ChevronRight size={10}  /> {mascota.edad} años de edad</p>
                            <p className="text-xs text-[#4C5A6D] flex items-center"><ChevronRight size={10}  /> Registro: {formatFecha(mascota.fechaRegistro)}</p>
                            {mascota.estadoID === 1
                              ? <p className="text-xs font-bold text-green-500 ">Activo</p>
                              : <p className="text-xs font-bold text-red-400 ">Inactivo</p>}
                            <div className="justify-end card-actions mt-1">
                              <button
                                onClick={() => {
                                  setMascotaSeleccionada({
                                    id: mascota.mascotaID,
                                    nombre: mascota.nombre,
                                    edad: mascota.edad,
                                    razaID: mascota.razaID,
                                    especieID: mascota.especieID,
                                    estadoID: mascota.estadoID,
                                    especie: mascota.nombreEspecie,
                                    raza: mascota.nombreRaza,
                                    clienteId: usuario?.userID ?? "",
                                    clienteNombre: mascota.nombreCliente ?? "",
                                    estado: mascota.estadoID === 1 ? "Activa" : "Inactiva",
                                    fechaRegistro: mascota.fechaRegistro,
                                  });
                                  const el = document.getElementById("modal-editar-mascota") as HTMLInputElement | null;
                                  if (el) el.checked = true;
                                }}
                                className="btn btn-sm text-[#30618C]"
                              >
                                Editar
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-end mt-4">
                      <BtnAgregar
                        icon={<CirclePlus />}
                        title="Agregar Mascota"
                        color="#30618C"
                        modalName="modal-registrar-mascota-perfil"
                      />
                    </div>
                  </div>
                </>


            }


          </section>

        </div>
      </section>
      <ModalRegistrarMascotaPerfil onGuardado={recargarMascotas} />
      <ModalEditarMascota
        mascota={mascotaSeleccionada}
        onGuardado={recargarMascotas}
      />
    </main>
  );
};

export default Profile;