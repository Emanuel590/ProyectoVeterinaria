import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { UserPlus } from "lucide-react";
import Header from "../../layouts/dashBoardLayout/Header/Header";
import TablaEmpleadosRefactor from "./components/TablaEmpleados";
import FiltroEmpleados from "./components/FiltroEmpleados";
import { useModal } from "../../global/hooks/useModal";

// Lazy load modals for better performance

import type {
  Empleado,
  FiltrosEmpleado,
} from "./types/empleado";
import {
  obtenerEmpleados,
} from "./services/empleadoService";
import Modal from "../../global/components/Modal";
import { ModalAcciones } from "./components/ModalAcciones";
import type { EmpleadosResponse } from "./types/empleadoType";
import { useFetch } from "../../global/hooks/useFetch";

const Empleados = () => {
  const { data } = useFetch<EmpleadosResponse[]>("Empleados");
  const [filtros, setFiltros] = useState<FiltrosEmpleado>({
    busqueda: "",
    rol: "Todos",
    estado: "Todos",
  });




  // Cargar empleados con useCallback





  return (
    <div className="flex-1 overflow-auto relative z-10">
      <Header title="Empleados" />

      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8">
        {/* Encabezado */}
        <div>
          <h1 className="font-bold tracking-tight text-[#263238] text-2xl sm:text-3xl mb-6">
            Panel de Empleados - Drs. Villalobos
          </h1>
        </div>
        <motion.div
          className="mb-6 flex justify-between items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <button
            onClick={() =>{}}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <UserPlus className="w-5 h-5" />
            Nuevo Empleado
          </button>
        </motion.div>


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
          <TablaEmpleadosRefactor
            empleados={data ?? []}
            onEditar={() => {}}
            onCambiarEstado={() => {}}
          />
        </motion.div>

        <ModalAcciones idModal="modal-acciones" />


      </main>
    </div>
  );
};

export default Empleados;
