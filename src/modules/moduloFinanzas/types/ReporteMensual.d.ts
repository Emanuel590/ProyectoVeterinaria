export type ReporteMensual = {
  mes: string;
  ingresosTotales: number;
  egresosTotales: number;
  utilidadNeta: number;
  transaccionesDelMes: Transaccion[];
};

type Transaccion = {
  fecha: string;
  concepto: string;
  tipo: "Ingreso" | "Egreso";
  monto: number;
};  