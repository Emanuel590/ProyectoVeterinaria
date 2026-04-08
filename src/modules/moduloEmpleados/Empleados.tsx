import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Header from "../../layouts/dashBoardLayout/Header/Header";
import FiltroEmpleados from "./components/FiltroEmpleados";
import TableLayout from "../../layouts/dashBoardLayout/table/tableLayout";
import type { FiltrosEmpleado } from "./types/empleado";
import { ModalAcciones } from "./components/ModalAcciones";
import type { EmpleadosResponse } from "./types/empleadoType";
import { useFetch } from "../../global/hooks/useFetch";
import { columnsEmpleado } from "./components/TablaEmpleados";
import ModalEditar from "../moduloClientes/components/ModalEditar";
import { obtenerUserID } from "./services/empleado.Service";
import { useAuth } from "../moduloLogin/components/AuthContext";
import ProfileEmp from "./components/ProfileEmp";

const Empleados = () => {
  const { data, refetch } = useFetch<EmpleadosResponse[]>("Empleados");

  const { usuario } = useAuth();
  const rol = usuario?.roleID ?? 0;

  const [filtros, setFiltros] = useState<FiltrosEmpleado>({
    busqueda: "",
    rol: "Todos",
    estado: "Todos",
  });

  const [clienteEditar, setClienteEditar] = useState<string>("");

  const [empleadoSeleccionado, setEmpleadoSeleccionado] = useState<EmpleadosResponse>({
    empleadoID: "",
    userID: "",
    nombre: "",
    correo: "",
    telefono: "",
    estado: "",
    roleID: 3,
    diasLibres: 0,
    diasConTurno: 0,
  });

  // Aplicar filtros a la data
  const datosFiltrados = useMemo(() => {
    if (!data) return [];
    return data.filter((e) => {
      const busqueda = filtros.busqueda?.toLowerCase() ?? "";
      const coincideBusqueda =
        !busqueda ||
        e.nombre?.toLowerCase().includes(busqueda) ||
        e.correo?.toLowerCase().includes(busqueda);

      const coincideRol =
        !filtros.rol || filtros.rol === "Todos" ||
        (filtros.rol === "Administrador" && e.roleID === 1) ||
        (filtros.rol === "Empleado" && e.roleID === 2);

      const coincideEstado =
        !filtros.estado || filtros.estado === "Todos" ||
        e.estado?.toLowerCase() === filtros.estado.toLowerCase();

      return coincideBusqueda && coincideRol && coincideEstado;
    });
  }, [data, filtros]);

  const onEdit = async (id: string) => {
    try {
      const data = await obtenerUserID(id);
      setClienteEditar(data?.userID ?? "");
      const modal = document.getElementById("EditarUsuario") as HTMLInputElement | null;
      if (modal) modal.checked = true;
    } catch {}
  };

  const onAcciones = (empleado: EmpleadosResponse) => {
    setEmpleadoSeleccionado(empleado);
  };

  return (
    <div className="flex-1 overflow-auto relative z-10">
      <Header title="Empleados" />

      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8">
        <div>
          <h1 className="font-bold tracking-tight text-[#263238] text-2xl sm:text-3xl mb-6">
            Panel de Empleados - Drs. Villalobos
          </h1>
        </div>

        {rol === 1 && (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <FiltroEmpleados filtros={filtros} onFiltrosChange={setFiltros} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <TableLayout<EmpleadosResponse>
                data={datosFiltrados}
                columns={columnsEmpleado(onEdit, onAcciones)}
                pageSizeInicial={10}
              />
            </motion.div>

            <ModalAcciones
              idModal="modal-acciones"
              empleadoId={empleadoSeleccionado.empleadoID}
              empleadoNombre={empleadoSeleccionado.nombre}
              empleadoUserID={empleadoSeleccionado.userID}
              empleadoRoleID={empleadoSeleccionado.roleID}
              empleadoEstado={empleadoSeleccionado.estado}
              onExitoIncapacidad={refetch}
              onRefetch={refetch}
            />

            <ModalEditar
              idModal="EditarUsuario"
              onSuccess={refetch}
              cliente={clienteEditar}
            />
          </>
        )}

        {rol === 2 && <ProfileEmp />}
      </main>
    </div>
  );
};

export default Empleados;