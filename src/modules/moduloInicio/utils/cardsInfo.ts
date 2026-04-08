import { CalendarCog, Cat, ChartNoAxesCombined, Dog } from "lucide-react";
import type { CardsInfo } from "../../../global/types/cardsInfoType";

export const cardsInfo = (
  pendientes: number,
  ingresosDelDia: number
): CardsInfo[] => [
  {
    nombre: "Mascotas diarias atendidas",
    icon: Cat,
    color: "#A66B49",
    valor: 10,
  },
  {
    nombre: "Mascotas en custodia",
    icon: Dog,
    color: "#A66B49",
    valor: 10,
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