export interface Transaccion {
  fecha: string;
  concepto: string;
  tipo: "Ingreso" | "Egreso";
  monto: number;
}

export interface MetricaFinanciera {
  titulo: string;
  valor: number;
  cambio: number;
  icono: any;
  color: string;
}
