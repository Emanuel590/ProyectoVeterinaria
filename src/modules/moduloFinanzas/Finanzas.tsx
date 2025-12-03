import { motion } from "framer-motion";
import Header from "../../layouts/dashBoardLayout/Header/Header";
import Cards from "../../layouts/dashBoardLayout/cards/Cards";
import GraficoSimple from "./components/GraficoSimple";
import TablaTransacciones from "./components/TablaTransacciones";
import CuentasPorCobrar from "./components/CuentasPorCobrar";
import GraficoDistribucion from "./components/GraficoDistribucion";
import BusquedaFacturas from "./components/BusquedaFacturas";
import RegistrosModificados from "./components/RegistrosModificados";
import OtrasGestiones from "./components/OtrasGestiones";
import IngresosEmpleado from "./components/IngresosEmpleado";
import { metricasFinancieras, transaccionesMock } from "./utils/mockData";

const Finanzas = () => {
  return (
    <div className="flex-1 overflow-auto relative z-10">
      <Header title="Finanzas" />

      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8">
        <h1 className="font-bold tracking-tight text-[#263238] sm:text-3xl mb-6">
          Panel Financiero
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            {metricasFinancieras.map((item) => (
              <Cards
                key={item.titulo}
                nombre={item.titulo}
                icon={item.icono}
                color={item.color}
                valor={item.valor}
                moneda={
                  item.titulo.toLowerCase().includes("ingresos") ||
                  item.titulo.toLowerCase().includes("egresos") ||
                  item.titulo.toLowerCase().includes("utilidad")
                }
              />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6">
              <h1 className="text-2xl font-bold py-4">Ingresos vs Egresos</h1>
              <GraficoSimple />
            </div>
            <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6">
              <h1 className="text-2xl font-bold py-4">
                Distribución de Egresos
              </h1>
              <GraficoDistribucion />
            </div>
          </div>

          <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6 mb-6">
            <h1 className="text-2xl font-bold py-4">Transacciones Recientes</h1>
            <TablaTransacciones transacciones={transaccionesMock} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6">
              <h1 className="text-2xl font-bold py-4">Cuentas por Cobrar</h1>
              <CuentasPorCobrar />
            </div>
            <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6">
              <h1 className="text-2xl font-bold py-4">Facturas</h1>
              <BusquedaFacturas />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6">
              <h1 className="text-2xl font-bold py-4">Gestión de Caja</h1>
              <OtrasGestiones />
            </div>
            <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6">
              <h1 className="text-2xl font-bold py-4">Correcciones</h1>
              <RegistrosModificados />
            </div>
          </div>

          <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6">
            <h1 className="text-2xl font-bold py-4">Ingresos por Empleado</h1>
            <IngresosEmpleado />
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Finanzas;
