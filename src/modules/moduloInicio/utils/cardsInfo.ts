import { CalendarCog, CalendarOff, Cat, ChartNoAxesCombined } from "lucide-react";
import type { CardsInfo } from "../../../global/types/cardsInfoType";

export const cardsInfo = (
  pendientes: number,
  ingresosDelDia: number,
  diarias: number,
  canceladas: number
): CardsInfo[] => [
  {
    nombre: "Mascotas diarias atendidas",
    icon: Cat,
    color: "#A66B49",
    valor:diarias,
  },
  {
    nombre: "Citas diarias canceladas",
    icon: CalendarOff,
    color: "#A66B49",
    valor: canceladas,
  },
  {
    nombre: "Citas diarias pendientes",
    icon: CalendarCog,
    color: "#EC4899",
    valor: pendientes,
  },
  {
    nombre: "Ingresos del dia",
    icon: ChartNoAxesCombined,
    color: "#6366F1",
    valor: ingresosDelDia,
    moneda: true,
  },
];