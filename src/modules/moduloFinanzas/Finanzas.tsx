import { motion } from "framer-motion";
import { memo, useMemo, useState } from "react";
import Header from "../../layouts/dashBoardLayout/Header/Header";
import Cards from "../../layouts/dashBoardLayout/cards/Cards";
import PieChartBoard from "../../layouts/dashBoardLayout/charts/PieChartBoard";
import BarChartLayout from "../../layouts/dashBoardLayout/charts/BarChartLayout";
import TablaTransacciones from "./components/TablaTransacciones";
import CuentasPorCobrar from "./components/CuentasPorCobrar";
import RegistrosModificados from "./components/RegistrosModificados";
import OtrasGestiones from "./components/OtrasGestiones";
import IngresosEmpleado from "./components/IngresosEmpleado";
import BtnAgregar from "../../global/components/BTN/BtnAgregar";
import { CirclePlus } from "lucide-react";
import ModalAgregarTransaccion from "./components/ModalAgregarTransaccion";
import ModalAgregarFactura from "./components/ModalAgregarFactura";
import ModalAgregarCobro from "./components/ModalAgregarCobro";
import ModalFacturaDetalle from "./components/ModalFacturaDetalle";
import type { FacturasResponse } from './types/tableFacInfo'
import { useFetch } from '../../global/hooks/useFetch'
import TableLayout from '../../layouts/dashBoardLayout/table/tableLayout'

import {
  metricasFinancieras,
  transaccionesMock,
  chartDistribucion,
  chartIngresos,
} from "./utils/mockData";
import { columnsFac } from "./utils/tablaFactinfo";
import Servicios from "../moduloServicios/Servicios";
import ModalAgregarServicio from "../moduloServicios/components/ModalAgregarServicio";



const CHART_COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#8dd1e1"];


const Finanzas = memo(() => {
  const { data: dataServicios, refetch: refetchServicios } = useFetch<ServicioResponse[]>('Servicios')
  const iconoAgregar = useMemo(() => <CirclePlus />, []);
  const { data } = useFetch<FacturasResponse[]>('Facturas')
  //const { FacDetalle, useFacDetalle } = useState<string>("");

  const [facturaSel, setFacturaSel] = useState<FacturasResponse | null>(null);
  const cols = useMemo(() => columnsFac(setFacturaSel), []);

  const [busqueda, setBusqueda] = useState("");
  const [soloUltimos15, setSoloUltimos15] = useState(false);


  const dataFiltrada = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    const hoy = new Date();
    const hace15 = new Date();
    hace15.setDate(hoy.getDate() - 15);

    return (data ?? []).filter((f) => {
      // filtro por nombre
      const nombreOk = !q || (f.usuario ?? "").toLowerCase().includes(q);

      // filtro por últimos 15 días
      if (!soloUltimos15) return nombreOk;

      const fechaFactura = new Date(f.fecha);
      const fechaOk = fechaFactura >= hace15 && fechaFactura <= hoy;

      return nombreOk && fechaOk;
    });
  }, [data, busqueda, soloUltimos15]);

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
          transition={{ duration: 0.5 }}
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
                  item.titulo.toLowerCase().includes("utilidad") ||
                  item.titulo.toLowerCase().includes("cobrar")
                }
              />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6">
              <h1 className="text-2xl font-bold py-4">Ingresos vs Egresos</h1>
              <BarChartLayout data={chartIngresos} isAnimationActive={false} />
            </div>
            <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6">
              <h1 className="text-2xl font-bold py-4">
                Distribución de Egresos
              </h1>
              <PieChartBoard
                orderStatusData={chartDistribucion}
                COLORS={CHART_COLORS}
              />
            </div>
          </div>

          <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6 mb-6">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold py-4">
                Transacciones Recientes
              </h1>
              <BtnAgregar
                title="Agregar Transacción"
                icon={iconoAgregar}
                color="#73B2D9"
                modalName="AgregarTransaccion"
              />
            </div>
            <TablaTransacciones transacciones={transaccionesMock} />
          </div>


          <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6 mb-6">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold py-4">Facturas</h1>

              <div className="flex items-center gap-3">
                <input
                  type="text"
                  placeholder="Buscar por nombre..."
                  className="input"
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                />

                <button
                  type="button"
                  className={`btn btn-sm ${soloUltimos15 ? "btn-primary" : "btn-outline"}`}
                  onClick={() => setSoloUltimos15((v) => !v)}
                >
                  {soloUltimos15 ? "Mostrando últimos 15 días" : "Últimos 15 días"}
                </button>

                {soloUltimos15 && (
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost"
                    onClick={() => setSoloUltimos15(false)}
                  >
                    Quitar
                  </button>
                )}
              </div>
            </div>

            <TableLayout<FacturasResponse> data={dataFiltrada} columns={cols} />
          </div>



          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold py-4">Cuentas por Cobrar</h1>
                <BtnAgregar
                  title="Agregar Cobro"
                  icon={iconoAgregar}
                  color="#73B2D9"
                  modalName="AgregarCobro"
                />
              </div>
              <CuentasPorCobrar />

            </div>
            <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold py-4">Servicios</h1>
                <BtnAgregar
                  title="Agregar Servicio"
                  icon={iconoAgregar}
                  color="#73B2D9"
                  modalName="AgregarServicio"
                />
              </div>
              <Servicios  data={dataServicios ?? []} />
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
      <ModalAgregarTransaccion idModal="AgregarTransaccion" />
      <ModalAgregarFactura idModal="AgregarFactura" />
      <ModalAgregarCobro idModal="AgregarCobro" />
      <ModalFacturaDetalle idModal="FacDetalle" factura={facturaSel} />
      <ModalAgregarServicio idModal="AgregarServicio" onSuccess={refetchServicios} />

    </div>
  );
});

Finanzas.displayName = "Finanzas";

export default Finanzas;
