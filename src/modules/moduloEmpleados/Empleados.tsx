import { useState } from "react";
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

  const {usuario} = useAuth();
  const rol=usuario?.roleID ?? 0;
  const [filtros, setFiltros] = useState<FiltrosEmpleado>({
    busqueda: "",
    rol: "Todos",
    estado: "Todos",
  });

  const [clienteEditar, setClienteEditar] = useState<string>("");

  console.log("ROL DEL USUARIO:", rol);
  // Estado para saber qué empleado se seleccionó en la tabla (para el ModalAcciones)
  const [empleadoSeleccionado, setEmpleadoSeleccionado] = useState<{
    id: string;
    nombre: string;
  }>({ id: "", nombre: "" });

  const onEdit = async (id: string) => {
    try {
      const data = await obtenerUserID(id);
      setClienteEditar(data?.userID ?? "");
      const modal = document.getElementById("EditarUsuario") as HTMLInputElement | null;
      if (modal) modal.checked = true;
    } catch (error) {}
  };

  // CA-3: Guarda el empleado seleccionado antes de abrir el ModalAcciones
  const onAcciones = (empleadoId: string, empleadoNombre: string) => {
    setEmpleadoSeleccionado({ id: empleadoId, nombre: empleadoNombre });
  };

  // Se llama cuando la incapacidad se registró exitosamente
  const onExitoIncapacidad = () => {
    refetch(); // Refresca la tabla para mostrar el nuevo estado "Baja Temporal"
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

        {
          rol===1 && (<>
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
            data={data ?? []}
            columns={columnsEmpleado(onEdit, onAcciones)}
            pageSizeInicial={10}
          />
        </motion.div>

        {/* ModalAcciones recibe el empleado seleccionado */}
        <ModalAcciones
          idModal="modal-acciones"
          empleadoId={empleadoSeleccionado.id}
          empleadoNombre={empleadoSeleccionado.nombre}
          onExitoIncapacidad={onExitoIncapacidad}
        />

        <ModalEditar
          idModal="EditarUsuario"
          onSuccess={refetch}
          cliente={clienteEditar}
        />
          </>)
          
        }
        {
          rol===2 && (<ProfileEmp />)
        }
      </main>
    </div>
  );
};

export default Empleados;