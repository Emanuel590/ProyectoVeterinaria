export interface Transaccion {
  id: string;
  fecha: string;
  concepto: string;
  tipo: "Ingreso" | "Egreso";
  monto: number;
  categoria: string;
}

export interface MetricaFinanciera {
  titulo: string;
  valor: number;
  cambio: number;
  icono: any;
  color: string;
}
