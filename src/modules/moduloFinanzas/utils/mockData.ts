import type { Transaccion, MetricaFinanciera } from "../types/finanzas";
import { TrendingUp, TrendingDown, DollarSign, Clock } from "lucide-react";

// FIN-003: Estado de Resultados (Ingresos vs Egresos)
export const metricasFinancieras: MetricaFinanciera[] = [
  {
    titulo: "Ingresos Totales",
    valor: 347500,
    cambio: 15.3,
    icono: TrendingUp,
    color: "#10B981",
  },
  {
    titulo: "Egresos Totales",
    valor: 198450,
    cambio: -8.2,
    icono: TrendingDown,
    color: "#EF4444",
  },
  {
    titulo: "Utilidad Neta",
    valor: 149050,
    cambio: 28.5,
    icono: DollarSign,
    color: "#3B82F6",
  },
  {
    titulo: "Cuentas por Cobrar",
    valor: 45000,
    cambio: -12.1,
    icono: Clock,
    color: "#F59E0B",
  },
];

// FIN-001: Registro de Ingresos (Consultas y Ventas) y FIN-002: Registro de Egresos
export const transaccionesMock: Transaccion[] = [
  {
    id: "1",
    fecha: "2025-12-03",
    concepto: "Consulta veterinaria - Cliente Martínez con mascota Luna",
    tipo: "Ingreso",
    monto: 15000,
    categoria: "Consultas",
  },
  {
    id: "2",
    fecha: "2025-12-03",
    concepto: "Venta: Alimento Premium Canino 10kg",
    tipo: "Ingreso",
    monto: 12500,
    categoria: "Ventas",
  },
  {
    id: "3",
    fecha: "2025-12-02",
    concepto: "Compra de insumos - Proveedor VetMed",
    tipo: "Egreso",
    monto: 45000,
    categoria: "Compra de Insumos",
  },
  {
    id: "4",
    fecha: "2025-12-02",
    concepto: "Pago de vacunas - Lote mensual",
    tipo: "Egreso",
    monto: 32000,
    categoria: "Recurrente/Fijo",
  },
  {
    id: "5",
    fecha: "2025-12-01",
    concepto: "Pago parcial - Cliente García (Anticipo cirugía)",
    tipo: "Ingreso",
    monto: 8000,
    categoria: "Consultas",
  },
  {
    id: "6",
    fecha: "2025-12-01",
    concepto: "Servicios básicos - Electricidad y agua",
    tipo: "Egreso",
    monto: 3800,
    categoria: "Servicios Básicos",
  },
  {
    id: "7",
    fecha: "2025-11-30",
    concepto: "Pago de salarios - Personal veterinario",
    tipo: "Egreso",
    monto: 85000,
    categoria: "Sueldos",
  },
  {
    id: "8",
    fecha: "2025-11-30",
    concepto: "Consulta + Cirugía - Cliente López",
    tipo: "Ingreso",
    monto: 28000,
    categoria: "Consultas",
  },
  {
    id: "9",
    fecha: "2025-11-29",
    concepto: "Alquiler oficina clínica veterinaria",
    tipo: "Egreso",
    monto: 25000,
    categoria: "Recurrente/Fijo",
  },
  {
    id: "10",
    fecha: "2025-11-29",
    concepto: "Venta de medicamentos varios",
    tipo: "Ingreso",
    monto: 8500,
    categoria: "Ventas",
  },
];

// Datos para gráfico de distribución de egresos (PieChart)
export const chartDistribucion = [
  { name: "Sueldos", value: 85000 },
  { name: "Insumos", value: 45000 },
  { name: "Servicios", value: 25000 },
  { name: "Alquiler", value: 25000 },
  { name: "Otros", value: 18450 },
];

// Datos para gráfico de ingresos vs egresos (BarChart)
export const chartIngresos = [
  { name: "Julio", uv: 285000, pv: 165000, amt: 450000 },
  { name: "Agosto", uv: 298000, pv: 172000, amt: 470000 },
  { name: "Septiembre", uv: 312000, pv: 181000, amt: 493000 },
  { name: "Octubre", uv: 325000, pv: 189000, amt: 514000 },
  { name: "Noviembre", uv: 338000, pv: 195000, amt: 533000 },
  { name: "Diciembre", uv: 347500, pv: 198450, amt: 545950 },
];
