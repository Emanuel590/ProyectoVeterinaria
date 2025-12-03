import { useState, useEffect, useCallback, lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { UserPlus, Loader2 } from "lucide-react";
import Header from "../../layouts/dashBoardLayout/Header/Header";
import TablaEmpleadosRefactor from "./components/TablaEmpleados";
import FiltroEmpleados from "./components/FiltroEmpleados";
import { useModal } from "../../global/hooks/useModal";

// Lazy load modals for better performance
const ModalEmpleado = lazy(() => import("./components/ModalEmpleado"));
const ModalHorario = lazy(() => import("./components/ModalHorario"));
const ModalIncapacidad = lazy(() => import("./components/ModalIncapacidad"));
const ModalCambiarContrasena = lazy(
  () => import("./components/ModalCambiarContrasena")
);
const ModalConfirmacion = lazy(() => import("./components/ModalConfirmacion"));
import type {
  Empleado,
  FiltrosEmpleado,
  FormularioEmpleado,
} from "./types/empleado";
import {
  obtenerEmpleados,
  registrarEmpleado,
  modificarEmpleado,
  cambiarEstadoEmpleado,
} from "./services/empleadoService";

const Empleados = () => {
  const [empleados, setEmpleados] = useState<Empleado[]>([]);
  const [filtros, setFiltros] = useState<FiltrosEmpleado>({
    busqueda: "",
    rol: "Todos",
    estado: "Todos",
  });
  const [cargando, setCargando] = useState(false);

  // Modal states usando custom hook useModal
  const modalEmpleado = useModal();
  const modalHorario = useModal();
  const modalIncapacidad = useModal();
  const modalContrasena = useModal();
  const modalConfirmacion = useModal();

  const [empleadoEditar, setEmpleadoEditar] = useState<Empleado | null>(null);
  const [empleadoHorario, setEmpleadoHorario] = useState<Empleado | null>(null);
  const [empleadoIncapacidad, setEmpleadoIncapacidad] =
    useState<Empleado | null>(null);
  const [empleadoContrasena, setEmpleadoContrasena] = useState<Empleado | null>(
    null
  );
  const [empleadoDesactivar, setEmpleadoDesactivar] = useState<{
    empleado: Empleado;
    nuevoEstado: "Activo" | "Inactivo";
  } | null>(null);
  const [mensaje, setMensaje] = useState<{
    tipo: "success" | "error";
    texto: string;
  } | null>(null);

  // Cargar empleados con useCallback
  const cargarEmpleados = useCallback(async () => {
    setCargando(true);
    try {
      const datos = await obtenerEmpleados(filtros);
      setEmpleados(datos);
    } catch (error) {
      mostrarMensaje("error", "Error al cargar los empleados");
    } finally {
      setCargando(false);
    }
  }, [filtros]);

  useEffect(() => {
    cargarEmpleados();
  }, [cargarEmpleados]);

  const mostrarMensaje = useCallback(
    (tipo: "success" | "error", texto: string) => {
      setMensaje({ tipo, texto });
      setTimeout(() => setMensaje(null), 5000);
    },
    []
  );

  // HU: EMP-001 - Registrar nuevo empleado
  const handleNuevoEmpleado = useCallback(() => {
    setEmpleadoEditar(null);
    modalEmpleado.open();
  }, [modalEmpleado]);

  // HU: EMP-002 - Modificar empleado
  const handleEditarEmpleado = useCallback(
    (empleado: Empleado) => {
      setEmpleadoEditar(empleado);
      modalEmpleado.open();
    },
    [modalEmpleado]
  );

  // HU: EMP-005 - Consultar turnos y horario
  const handleVerHorario = useCallback(
    (empleado: Empleado) => {
      setEmpleadoHorario(empleado);
      modalHorario.open();
    },
    [modalHorario]
  );

  // HU: EMP-006 - Registrar incapacidad o baja
  const handleRegistrarIncapacidad = useCallback(
    (empleado: Empleado) => {
      setEmpleadoIncapacidad(empleado);
      modalIncapacidad.open();
    },
    [modalIncapacidad]
  );

  // HU: EMP-007 - Cambiar contraseña
  const handleCambiarContrasena = useCallback(
    (empleado: Empleado) => {
      setEmpleadoContrasena(empleado);
      modalContrasena.open();
    },
    [modalContrasena]
  );

  const handleGuardarEmpleado = useCallback(
    async (datos: FormularioEmpleado) => {
      try {
        if (empleadoEditar) {
          // Editar
          await modificarEmpleado(empleadoEditar.id, datos);
          mostrarMensaje("success", "Empleado actualizado exitosamente");
        } else {
          // Crear nuevo
          await registrarEmpleado(datos);
          mostrarMensaje("success", "Empleado registrado exitosamente");
        }
        await cargarEmpleados();
        modalEmpleado.close();
      } catch (error) {
        throw error; // El modal maneja el error
      }
    },
    [empleadoEditar, cargarEmpleados, mostrarMensaje, modalEmpleado]
  );

  // HU: EMP-003 - Desactivar/Reactivar cuenta
  const handleCambiarEstado = useCallback(
    async (id: string, nuevoEstado: "Activo" | "Inactivo") => {
      const empleado = empleados.find((e) => e.id === id);

      // Advertencia si tiene citas pendientes (simulado)
      if (nuevoEstado === "Inactivo" && empleado) {
        setEmpleadoDesactivar({ empleado, nuevoEstado });
        modalConfirmacion.open();
        return;
      }

      // Si es reactivación, proceder directamente
      await ejecutarCambioEstado(id, nuevoEstado);
    },
    [empleados, modalConfirmacion]
  );

  // Ejecutar el cambio de estado después de la confirmación
  const ejecutarCambioEstado = useCallback(
    async (id: string, nuevoEstado: "Activo" | "Inactivo") => {
      try {
        await cambiarEstadoEmpleado(id, nuevoEstado);
        mostrarMensaje(
          "success",
          nuevoEstado === "Activo"
            ? "Cuenta reactivada exitosamente"
            : "Cuenta desactivada exitosamente"
        );
        await cargarEmpleados();
      } catch (error) {
        mostrarMensaje("error", "Error al cambiar el estado del empleado");
      }
    },
    [cargarEmpleados, mostrarMensaje]
  );

  return (
    <div className="flex-1 overflow-auto relative z-10">
      <Header title="Gestión de Empleados" />

      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8">
        {/* Encabezado */}
        <motion.div
          className="mb-6 flex justify-between items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div>
            <h1 className="font-bold tracking-tight text-[#263238] text-2xl sm:text-3xl">
              Empleados
            </h1>
            <p className="mt-2 text-gray-600">
              Gestiona el personal de la veterinaria, roles y permisos
            </p>
          </div>
          <button
            onClick={handleNuevoEmpleado}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <UserPlus className="w-5 h-5" />
            Nuevo Empleado
          </button>
        </motion.div>

        {/* Mensaje de éxito/error */}
        {mensaje && (
          <motion.div
            className={`mb-4 p-4 rounded-lg ${
              mensaje.tipo === "success"
                ? "bg-green-100 border border-green-400 text-green-700"
                : "bg-red-100 border border-red-400 text-red-700"
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            {mensaje.texto}
          </motion.div>
        )}

        {/* Filtros */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <FiltroEmpleados filtros={filtros} onFiltrosChange={setFiltros} />
        </motion.div>

        {/* Tabla de empleados - Usando componente refactorizado */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <TablaEmpleadosRefactor
            empleados={empleados}
            onEditar={handleEditarEmpleado}
            onVerHorario={handleVerHorario}
            onRegistrarIncapacidad={handleRegistrarIncapacidad}
            onCambiarContrasena={handleCambiarContrasena}
            onCambiarEstado={handleCambiarEstado}
            cargando={cargando}
          />
        </motion.div>

        {/* Modales con lazy loading y Suspense para mejor performance */}
        <Suspense
          fallback={
            <div className="flex items-center justify-center p-4">
              <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
            </div>
          }
        >
          {/* Modal de formulario */}
          <ModalEmpleado
            isOpen={modalEmpleado.isOpen}
            onClose={modalEmpleado.close}
            onGuardar={handleGuardarEmpleado}
            empleado={empleadoEditar}
            titulo={empleadoEditar ? "Editar Empleado" : "Nuevo Empleado"}
          />

          {/* Modal de horario - HU: EMP-005 */}
          {empleadoHorario && (
            <ModalHorario
              isOpen={modalHorario.isOpen}
              onClose={() => {
                modalHorario.close();
                setEmpleadoHorario(null);
              }}
              empleadoId={empleadoHorario.id}
              empleadoNombre={`${empleadoHorario.nombre} ${empleadoHorario.apellidos}`}
            />
          )}

          {/* Modal de incapacidad - HU: EMP-006 */}
          {empleadoIncapacidad && (
            <ModalIncapacidad
              isOpen={modalIncapacidad.isOpen}
              onClose={() => {
                modalIncapacidad.close();
                setEmpleadoIncapacidad(null);
              }}
              empleadoId={empleadoIncapacidad.id}
              empleadoNombre={`${empleadoIncapacidad.nombre} ${empleadoIncapacidad.apellidos}`}
              onExito={() => {
                mostrarMensaje(
                  "success",
                  "Incapacidad registrada. El empleado ha sido marcado como Baja Temporal."
                );
                cargarEmpleados();
              }}
            />
          )}

          {/* Modal de cambiar contraseña - HU: EMP-007 */}
          {empleadoContrasena && (
            <ModalCambiarContrasena
              isOpen={modalContrasena.isOpen}
              onClose={() => {
                modalContrasena.close();
                setEmpleadoContrasena(null);
              }}
              empleadoId={empleadoContrasena.id}
              empleadoNombre={`${empleadoContrasena.nombre} ${empleadoContrasena.apellidos}`}
            />
          )}

          {/* Modal de confirmación de desactivación - HU: EMP-003 */}
          {empleadoDesactivar && (
            <ModalConfirmacion
              isOpen={modalConfirmacion.isOpen}
              onClose={() => {
                modalConfirmacion.close();
                setEmpleadoDesactivar(null);
              }}
              onConfirm={() => {
                ejecutarCambioEstado(
                  empleadoDesactivar.empleado.id,
                  empleadoDesactivar.nuevoEstado
                );
                setEmpleadoDesactivar(null);
              }}
              titulo="Desactivar cuenta de empleado"
              mensaje={`¿Está seguro de desactivar la cuenta de ${empleadoDesactivar.empleado.nombre} ${empleadoDesactivar.empleado.apellidos}?\n\nNota: Si el empleado tiene citas pendientes, se le notificará al personal.`}
              textoConfirmar="Desactivar cuenta"
              textoCancelar="Cancelar"
              tipo="danger"
            />
          )}
        </Suspense>
      </main>
    </div>
  );
};

export default Empleados;
