import { motion } from "framer-motion";
import { memo, useCallback, useMemo, useState } from "react";
import Header from "../../layouts/dashBoardLayout/Header/Header";
import Cards from "../../layouts/dashBoardLayout/cards/Cards";
import PieChartBoard from "../../layouts/dashBoardLayout/charts/PieChartBoard";
import BarChartLayout from "../../layouts/dashBoardLayout/charts/BarChartLayout";
import TablaTransacciones from "./components/TablaTransacciones";
import OtrasGestiones from "./components/OtrasGestiones";
import BtnAgregar from "../../global/components/BTN/BtnAgregar";
import {
  CirclePlus,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Clock,
  PackagePlus,
  PackageOpen,
  PackageX,
} from "lucide-react"; import ModalAgregarTransaccion from "./components/ModalAgregarTransaccion";
import ModalAgregarFactura from "./components/ModalAgregarFactura";
import ModalAgregarProveedor from "./components/ModalAgregarProveedor";
import ModalAgregarCobro from "./components/ModalAgregarCobro";
import ModalFacturaDetalle from "./components/ModalFacturaDetalle";
import ModalReporteMensual from "./components/ModalReporteMensual";
import type { Facturas, FacturasResponse } from "./types/tableFacInfo";
import type { ProveedorResponse } from "./types/proveedorInfo";
import { useFetch } from "../../global/hooks/useFetch";
import TableLayout from "../../layouts/dashBoardLayout/table/tableLayout";
import { metricasFinancieras, chartDistribucion } from "./utils/mockData";
import { columnsFac } from "./utils/tablaFactinfo";
import { columnsProv } from "./utils/tablaproveedor";
import Servicios from "../moduloServicios/Servicios";
import ModalAgregarServicio from "../moduloServicios/components/ModalAgregarServicio";
import { EditarFacturaEstado } from "./components/services/facturas.service";
import { EditarProveedorEstado } from "./components/services/proveedor.service";
import ModalEditarFactura from "./components/ModalEditarFactura";
import ModalEditarProveedor from "./components/ModalEditarProveedor";
import type { ServicioResponse } from "../moduloServicios/Types/serviciosType";
import { CambiarEstadoServicio } from "../moduloServicios/services/Servicios.service";
import { toast } from "react-toastify";
import ModalEditarServicio from "../moduloServicios/components/ModalEditarServicio";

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
  const { data: dataServicios, refetch: refetchServicios } =
    useFetch<ServicioResponse[]>("Servicios");

  const { data, refetch: refetchFacturas } =
    useFetch<FacturasResponse[]>("Facturas");

  const { data: proveedores, refetch: refetchProveedores } =
    useFetch<ProveedorResponse[]>("Proveedor");

  const iconoAgregar = useMemo(() => <CirclePlus />, []);

  const onEstadoServicio = useCallback(
    async (id: number) => {
      const servicio = (dataServicios ?? []).find((x) => x.servicioID === id);

      if (!servicio) {
        console.error("No se encontró el servicio");
        return;
      }

      let nuevoEstadoID = 1;

      if (servicio.estado === "Activo") {
        nuevoEstadoID = 2;
      } else if (servicio.estado === "Inactivo") {
        nuevoEstadoID = 1;
      }

      try {
        await CambiarEstadoServicio(id, { estadoID: nuevoEstadoID });
        toast.success("Estado del servicio actualizado");
        await refetchServicios();
      } catch (e: any) {
        console.error(
          "No se pudo actualizar el estado del servicio",
          e?.response?.data ?? e
        );
      }
    },
    [dataServicios, refetchServicios]
  );

  const [servicioEditar, setServicioEditar] = useState<number | null>(null);

  const onEditServicio = useCallback((id: number) => {
    setServicioEditar(id);

    setTimeout(() => {
      const modal = document.getElementById("EditarServicio") as HTMLInputElement | null;
      if (modal) modal.checked = true;
    }, 0);
  }, []);




  /// TRANSACCIONES ///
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



  const abrirReporteMensual = () => {
    const modal = document.getElementById(
      "ModalReporteMensual"
    ) as HTMLDialogElement | null;

    modal?.showModal();
  };


  /// INGRESOS EGRESSOS ///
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


  /// ESTADO DE LA FACTURA ///
  const onEstadoFactura = useCallback(
    async (id: string) => {
      const factura = (data ?? []).find((x) => x.facturaID === id);
      if (!factura) {
        console.error("No se encontró la factura");
        return;
      }

      let estadoIDActual = 3;
      if (factura.estado === "Pendiente") estadoIDActual = 3;
      else if (factura.estado === "Completada") estadoIDActual = 4;
      else if (factura.estado === "Cancelada") estadoIDActual = 5;

      let nuevoEstadoID = 3;
      if (estadoIDActual === 3) nuevoEstadoID = 4;
      else if (estadoIDActual === 4) nuevoEstadoID = 5;
      else if (estadoIDActual === 5) nuevoEstadoID = 3;

      try {
        await EditarFacturaEstado(id, { estadoID: nuevoEstadoID });
        await refetchFacturas();
        console.log("Estado actualizado");
      } catch (e: any) {
        console.error("No se pudo actualizar el estado", e?.response?.data ?? e);
      }
    },
    [data, refetchFacturas]
  );
  /// FACTURAS ///
  const [facturaSel, setFacturaSel] = useState<FacturasResponse | null>(null);
  const [busqueda, setBusqueda] = useState("");
  const [soloUltimos15, setSoloUltimos15] = useState(false);

  const [facturaEditar, setFacturaEditar] = useState<string>("");
  const [proveedorEditar, setProveedorEditar] = useState<string>("");

  const onEditFactura = useCallback((id: string) => {
    setFacturaEditar(id);
    setTimeout(() => {
      const modal = document.getElementById("EditarFactura") as HTMLInputElement | null;
      if (modal) modal.checked = true;
    }, 0);
  }, []);

  const onEditProveedor = useCallback((id: string) => {
    setProveedorEditar(id);
    setTimeout(() => {
      const modal = document.getElementById("EditarProveedor") as HTMLInputElement | null;
      if (modal) modal.checked = true;
    }, 0);
  }, []);

  const cols = useMemo(
    () => columnsFac(
      (factura) => setFacturaSel(factura),
      onEstadoFactura,
      onEditFactura
    ),
    [onEstadoFactura, onEditFactura]
  );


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



  /// PROVEEDORES ///
  const onDetalleProveedor = useCallback(
    (proveedor: ProveedorResponse) => {
      const factura = (data ?? []).find(
        (x) => x.facturaID === proveedor.proveedorID
      );

      if (factura) {
        setFacturaSel(factura);
      } else {
        console.error("No se encontró una factura relacionada con ese proveedor");
      }
    },
    [data]
  );

  const onEstadoProveedor = useCallback(
    async (id: string) => {
      const proveedor = (proveedores ?? []).find((x) => x.proveedorID === id);
      if (!proveedor) {
        console.error("No se encontró el proveedor");
        return;
      }

      let estadoIDActual = 3;
      if (proveedor.estado === "Pendiente") estadoIDActual = 3;
      else if (proveedor.estado === "Completada") estadoIDActual = 4;
      else if (proveedor.estado === "Cancelada") estadoIDActual = 5;

      let nuevoEstadoID = 3;
      if (estadoIDActual === 3) nuevoEstadoID = 4;
      else if (estadoIDActual === 4) nuevoEstadoID = 5;
      else if (estadoIDActual === 5) nuevoEstadoID = 3;

      try {
        await EditarProveedorEstado(id, { estadoID: nuevoEstadoID });
        await refetchProveedores();
      } catch (e: any) {
        console.error(
          "No se pudo actualizar el estado del proveedor",
          e?.response?.data ?? e
        );
      }
    },
    [proveedores, refetchProveedores]
  );

  const colsProveedor = useMemo(
    () => columnsProv(onDetalleProveedor, onEstadoProveedor, onEditProveedor),
    [onDetalleProveedor, onEstadoProveedor, onEditProveedor]
  );

  //piechart
  const chartEstadosFinanzas = useMemo(() => {
    const conteo = {
      Pendiente: 0,
      Completada: 0,
      Cancelada: 0,
    };

    const normalizarEstado = (estado: string) => {
      const e = estado.trim().toLowerCase();

      if (e === "pendiente") return "Pendiente";
      if (e === "completada") return "Completada";
      if (e === "cancelada") return "Cancelada";

      return null;
    };

    for (const f of data ?? []) {
      const estado = normalizarEstado(String(f.estado ?? ""));
      if (estado) conteo[estado]++;
    }

    for (const p of proveedores ?? []) {
      const estado = normalizarEstado(String(p.estado ?? ""));
      if (estado) conteo[estado]++;
    }

    return [
      { name: "Pendiente", value: conteo.Pendiente },
      { name: "Completada", value: conteo.Completada },
      { name: "Cancelada", value: conteo.Cancelada },
    ].filter((item) => item.value > 0);
  }, [data, proveedores]);




  //cards 
  const metricasCards = useMemo(() => {
    const facturasLista = data ?? [];
    const proveedoresLista = proveedores ?? [];

    const totalIngresos = facturasLista.reduce(
      (acc, item) => acc + Number(item.monto ?? 0),
      0
    );

    const totalEgresos = proveedoresLista.reduce(
      (acc, item) => acc + Number(item.precio ?? 0),
      0
    );

    const utilidad = totalIngresos - totalEgresos;

    const pendientes =
      facturasLista.filter((x) => x.estado === "Pendiente").length +
      proveedoresLista.filter((x) => x.estado === "Pendiente").length;

    return [
      {
        nombre: "Ingresos",
        icon: TrendingUp,
        color: "#27F5D3",
        valor: totalIngresos,
        moneda: true,
      },
      {
        nombre: "Egresos",
        icon: TrendingDown,
        color: "#F5A623",
        valor: totalEgresos,
        moneda: true,
      },
      {
        nombre: "Utilidad",
        icon: DollarSign,
        color: "#73B2D9",
        valor: utilidad,
        moneda: true,
      },
      {
        nombre: "Pendientes",
        icon: Clock,
        color: "#F52727",
        valor: pendientes,
        moneda: false,
      },
    ];
  }, [data, proveedores]);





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
            {metricasCards.map((item) => (
              <Cards
                key={item.nombre}
                nombre={item.nombre}
                icon={item.icon}
                color={item.color}
                valor={item.valor}
                moneda={item.moneda}
              />
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6">
              <h1 className="text-2xl font-bold py-4">Ingresos vs Egresos</h1>
              <div className="w-full h-[300px] min-w-0">
                <BarChartLayout
                  data={chartIngresosEgresosFacturas}
                  bar1Key="ingresos"
                  bar1Name="Ingresos"
                  bar2Key="egresos"
                  bar2Name="Egresos"
                  isAnimationActive={false}
                />
              </div>
            </div>

            <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6">
              <h1 className="text-2xl font-bold py-4">Actualización de Estados</h1>
              <div className="w-full h-[300px] min-w-0">
                <PieChartBoard
                  orderStatusData={chartEstadosFinanzas}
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
                <BtnAgregar
                  title="Agregar"
                  icon={iconoAgregar}
                  color="#73B2D9"
                  modalName="AgregarFactura"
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
              data={dataFiltrada ?? []}
              columns={cols}
              pageSizeInicial={5}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold py-4">Proveedores</h1>
                <BtnAgregar
                  title="Agregar Cobro"
                  icon={iconoAgregar}
                  color="#73B2D9"
                  modalName="AgregarCobro"
                />
              </div>

              <TableLayout<ProveedorResponse>
                data={proveedores ?? []}
                columns={colsProveedor}
                pageSizeInicial={5}
              />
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
              <Servicios data={dataServicios ?? []} onEstadoServicio={onEstadoServicio} onEditServicio={onEditServicio} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6">
              <h1 className="text-2xl font-bold py-4">Gestión de Caja</h1>
              <OtrasGestiones transacciones={transaccionesRecientes} />
            </div>
          </div>
        </motion.div>
      </main>

      <ModalAgregarTransaccion idModal="AgregarTransaccion" />
      <ModalAgregarFactura
        idModal="AgregarFactura"
        onSuccess={(refetchFacturas)}
      />
      <ModalAgregarCobro
        idModal="AgregarCobro"
        onSuccess={refetchProveedores}
      />

      <ModalAgregarProveedor idModal="ModalAgregarProveedor" />

      <ModalReporteMensual
        idModal="ModalReporteMensual"
        transacciones={transaccionesRecientes}
      />

      <ModalFacturaDetalle idModal="FacDetalle" factura={facturaSel} />

      <ModalAgregarServicio
        idModal="AgregarServicio"
        onSuccess={refetchServicios}
      />

      <ModalEditarProveedor
        idModal="EditarProveedor"
        proveedorID={proveedorEditar}
        onSuccess={refetchProveedores}
      />

      <ModalEditarFactura
        idModal="EditarFactura"
        facturaID={facturaEditar}
        onSuccess={refetchFacturas}
      />

      <ModalEditarServicio
        idModal="EditarServicio"
        servicioID={servicioEditar}
        onSuccess={refetchServicios}
      />

    </div>
  );
});

Finanzas.displayName = "Finanzas";

export default Finanzas;