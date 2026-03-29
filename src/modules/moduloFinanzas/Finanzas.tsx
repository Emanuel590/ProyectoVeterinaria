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
import BtnAgregar from "../../global/components/BTN/BtnAgregar";
import { CirclePlus } from "lucide-react";
import ModalAgregarTransaccion from "./components/ModalAgregarTransaccion";
import ModalAgregarFactura from "./components/ModalAgregarFactura";
import ModalAgregarProveedor from "./components/ModalAgregarProveedor";
import ModalAgregarCobro from "./components/ModalAgregarCobro";
import ModalFacturaDetalle from "./components/ModalFacturaDetalle";
import ModalReporteMensual from "./components/ModalReporteMensual";
import type { FacturasResponse } from "./types/tableFacInfo";
import type { ProveedorResponse } from "./types/proveedorInfo";
import { calcularCajaYProyeccion } from "./utils/cajaCalculos";
import { useFetch } from "../../global/hooks/useFetch";
import TableLayout from "../../layouts/dashBoardLayout/table/tableLayout";
import { metricasFinancieras, chartDistribucion } from "./utils/mockData";
import { columnsFac } from "./utils/tablaFactinfo";
import Servicios from "../moduloServicios/Servicios";
import ModalAgregarServicio from "../moduloServicios/components/ModalAgregarServicio";
import { EditarFacturaEstado } from "./components/services/facturas.service";

const CHART_COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#8dd1e1"];

export type Transaccion = {
  fecha: string;
  concepto: string;
  tipo: "Ingreso" | "Egreso";
  monto: number;
};


const parseFechaLocal = (valor: string) => {
  if (!valor) return new Date("invalid");

  const limpio = valor.trim();

  if (/^\d{4}-\d{2}-\d{2}$/.test(limpio)) {
    const [year, month, day] = limpio.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  if (/^\d{4}-\d{2}-\d{2}T/.test(limpio)) {
    const soloFecha = limpio.slice(0, 10);
    const [year, month, day] = soloFecha.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  return new Date(limpio);
};

const Finanzas = memo(() => {
  const { data: dataServicios, refetch: refetchServicios } = useFetch<ServicioResponse[]>("Servicios");
  const iconoAgregar = useMemo(() => <CirclePlus />, []);
  const { data, refetch: refetchFacturas } = useFetch<FacturasResponse[]>("Facturas");
  const { data: proveedores } = useFetch<ProveedorResponse[]>("Proveedor");



  const transaccionesRecientes = useMemo<Transaccion[]>(() => {
    const transFacturas = (data ?? []).map((f) => ({
      fecha: String((f as any).fecha ?? ""),
      concepto: String((f as any).usuario ?? (f as any).nombre ?? "Sin nombre"),
      tipo: "Ingreso" as const,
      monto: Math.abs(Number((f as any).monto ?? (f as any).total ?? 0)),
    }));

    const transProveedores = (proveedores ?? []).map((p) => ({
      fecha: String((p as any).fechaCompra ?? (p as any).fecha ?? ""),
      concepto: String(
        (p as any).producto ??
        (p as any).nombreProducto ??
        "Sin producto"
      ),
      tipo: "Egreso" as const,
      monto: Math.abs(
        Number((p as any).monto ?? (p as any).precio ?? (p as any).total ?? 0)
      ),
    }));

    return [...transFacturas, ...transProveedores]
      .filter((t) => t.fecha && !isNaN(parseFechaLocal(t.fecha).getTime()))
      .sort(
        (a, b) =>
          parseFechaLocal(b.fecha).getTime() - parseFechaLocal(a.fecha).getTime()
      );
  }, [data, proveedores]);

  const resumenCaja = useMemo(() => {
    return calcularCajaYProyeccion(data ?? [], {
      mesesHistoricos: 6,
      aperturaManual: 0,
    });
  }, [data]);




  const chartIngresosEgresosFacturas = useMemo(() => {
    const facturas = data ?? [];
    const comprasProveedor = proveedores ?? [];

    const ahora = new Date();
    const inicio = new Date(ahora.getFullYear(), ahora.getMonth() - 11, 1);

    const map = new Map<string, { ingresos: number; egresos: number }>();

    const asegurarMes = (fecha: Date) => {
      const key = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, "0")}`;
      if (!map.has(key)) {
        map.set(key, { ingresos: 0, egresos: 0 });
      }
      return { actual: map.get(key)! };
    };

    for (const f of facturas) {
      const fecha = parseFechaLocal(String((f as any).fecha ?? ""));
      if (isNaN(fecha.getTime())) continue;
      if (fecha < inicio) continue;

      const monto = Number((f as any).monto ?? 0);
      if (monto <= 0) continue;

      const { actual } = asegurarMes(fecha);
      actual.ingresos += monto;
    }

    for (const p of comprasProveedor) {
      const fecha = parseFechaLocal(
        String((p as any).fechaCompra ?? (p as any).fecha ?? "")
      );
      if (isNaN(fecha.getTime())) continue;
      if (fecha < inicio) continue;

      const monto = Number(
        (p as any).monto ?? (p as any).precio ?? (p as any).total ?? 0
      );
      if (monto <= 0) continue;

      const { actual } = asegurarMes(fecha);
      actual.egresos += monto;
    }



    const out: Array<{ name: string; ingresos: number; egresos: number }> = [];

    for (let i = 0; i < 12; i++) {
      const d = new Date(inicio.getFullYear(), inicio.getMonth() + i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const label = d.toLocaleDateString("es-CR", {
        month: "short",
        year: "2-digit",
      });

      const valores = map.get(key) ?? { ingresos: 0, egresos: 0 };

      out.push({
        name: label,
        ingresos: Math.round(valores.ingresos),
        egresos: Math.round(valores.egresos),
      });
    }

    return out;
  }, [data, proveedores]);


  //facturas 


  const onEstadoFactura = async (id: string) => {
    const factura = (data ?? []).find((x) => x.facturaID === id);
    if (!factura) {
      console.error("No se encontró la factura");
      return;
    }

    console.log("Estado actual factura:", factura.estado);

    let estadoIDActual = 3;
    if (factura.estado === "Pendiente") estadoIDActual = 3;
    else if (factura.estado === "Completada") estadoIDActual = 4;
    else if (factura.estado === "Cancelada") estadoIDActual = 5;

    let nuevoEstadoID = 3;
    if (estadoIDActual === 3) nuevoEstadoID = 4;
    else if (estadoIDActual === 4) nuevoEstadoID = 5;
    else if (estadoIDActual === 5) nuevoEstadoID = 3;

    console.log("Nuevo estadoID:", nuevoEstadoID);

    try {
      await EditarFacturaEstado(id, { estadoID: nuevoEstadoID });
      await refetchFacturas();
      console.log("Estado actualizado");
    } catch (e: any) {
      console.error("No se pudo actualizar el estado", e?.response?.data ?? e);
    }
  };


  const [facturaSel, setFacturaSel] = useState<FacturasResponse | null>(null);

  const cols = useMemo(
    () => columnsFac(setFacturaSel, onEstadoFactura),
    [setFacturaSel, onEstadoFactura]
  );
  const [busqueda, setBusqueda] = useState("");
  const [soloUltimos15, setSoloUltimos15] = useState(false);

  const dataFiltrada = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    const hoy = new Date();
    const hace15 = new Date();
    hace15.setDate(hoy.getDate() - 15);

    return (data ?? []).filter((f) => {
      const nombreOk = !q || (f.usuario ?? "").toLowerCase().includes(q);

      if (!soloUltimos15) return nombreOk;

      const fechaFactura = parseFechaLocal(String(f.fecha));
      const fechaOk = fechaFactura >= hace15 && fechaFactura <= hoy;

      return nombreOk && fechaOk;
    });
  }, [data, busqueda, soloUltimos15]);

  const abrirReporteMensual = () => {
    const modal = document.getElementById(
      "ModalReporteMensual"
    ) as HTMLDialogElement | null;

    modal?.showModal();
  };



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
              <BarChartLayout
                data={chartIngresosEgresosFacturas}
                bar1Key="ingresos"
                bar1Name="Ingresos"
                bar2Key="egresos"
                bar2Name="Egresos"
                isAnimationActive={false}
              />
            </div>

            <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6">
              <h1 className="text-2xl font-bold py-4">Distribución de Egresos</h1>
              <div className="w-full h-[300px] min-w-0">
                <PieChartBoard
                  orderStatusData={chartDistribucion}
                  COLORS={CHART_COLORS}
                />
              </div>
            </div>
          </div>

          <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6 mb-6">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold py-4">Transacciones Recientes</h1>
              <button className="btn" onClick={abrirReporteMensual}>
                Transacciones del mes
              </button>
            </div>
            <TablaTransacciones transacciones={transaccionesRecientes} />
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
              </div>
            </div>

            <TableLayout<FacturasResponse>
              data={dataFiltrada}
              columns={cols}
              pageSizeInicial={5}
            />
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
              <Servicios data={dataServicios ?? []} />
              <Servicios data={dataServicios ?? []} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6">
              <h1 className="text-2xl font-bold py-4">Gestión de Caja</h1>
              <OtrasGestiones resumenCaja={resumenCaja} />
            </div>

           
          </div>
        </motion.div>
      </main>

      <ModalAgregarTransaccion idModal="AgregarTransaccion" />
      <ModalAgregarFactura idModal="AgregarFactura" />
      <ModalAgregarCobro idModal="AgregarCobro" />
      <ModalAgregarProveedor idModal="ModalAgregarProveedor" />

      <ModalReporteMensual
        idModal="ModalReporteMensual"
        transacciones={transaccionesRecientes}
      />
      <ModalFacturaDetalle idModal="FacDetalle" factura={facturaSel} />
      <ModalAgregarServicio idModal="AgregarServicio" onSuccess={refetchServicios} />
    </div>
  );
});

Finanzas.displayName = "Finanzas";

export default Finanzas;
