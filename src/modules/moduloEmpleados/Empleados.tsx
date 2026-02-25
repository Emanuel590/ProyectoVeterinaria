import { useState } from "react";
import { motion } from "framer-motion";
import Header from "../../layouts/dashBoardLayout/Header/Header";
import FiltroEmpleados from "./components/FiltroEmpleados";
import TableLayout from "../../layouts/dashBoardLayout/table/tableLayout";
import type {
  FiltrosEmpleado,
} from "./types/empleado";
import { ModalAcciones } from "./components/ModalAcciones";
import type { EmpleadosResponse } from "./types/empleadoType";
import { useFetch } from "../../global/hooks/useFetch";
import { columnsEmpleado } from "./components/TablaEmpleados";
import ModalEditar from "../moduloClientes/components/ModalEditar";
import { obtenerUserID } from "./services/empleado.Service";



const Empleados = () => {
  const { data, refetch } = useFetch<EmpleadosResponse[]>("Empleados");

  const [filtros, setFiltros] = useState<FiltrosEmpleado>({
    busqueda: "",
    rol: "Todos",
    estado: "Todos",
  });

  const [clienteEditar, setClienteEditar] = useState<string>("");


const onEdit = async (id: string) => {
  try {
    const data = await obtenerUserID(id);
    setClienteEditar(data?.userID ?? "");

    const modal = document.getElementById("EditarUsuario") as HTMLInputElement | null;
    if (modal) modal.checked = true;
  } catch (error) {
  }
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
          <TableLayout<EmpleadosResponse> data={data ?? []} columns={columnsEmpleado(onEdit)} pageSizeInicial={10} />
        </motion.div>

        <ModalAcciones idModal="modal-acciones" />

        <ModalEditar idModal="EditarUsuario" onSuccess={refetch} cliente={clienteEditar} />
      </main>
    </div>
  );
};

export default Empleados;
