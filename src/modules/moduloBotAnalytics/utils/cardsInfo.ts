import {
  MessageCircleQuestion,
  MessageCircleX,
  MessageCircle,
  TrendingUp,
} from "lucide-react";
import type { CardsInfo } from "../../../global/types/cardsInfoType.d";

export const cardsInfoBot = (
  total: number,
  respondidas: number,
  fallidas: number,
  tendencias: number,
): CardsInfo[] => [
  {
    nombre: "Total Preguntas",
    icon: MessageCircleQuestion,
    color: "#27F5D3",
    valor: total,
  },
  {
    nombre: "Respondidas",
    icon: MessageCircle,
    color: "#3CF527",
    valor: respondidas,
  },
  {
    nombre: "Sin Respuesta",
    icon: MessageCircleX,
    color: "#F52727",
    valor: fallidas,
  },
  {
    nombre: "Tendencias (≥10/sem)",
    icon: TrendingUp,
    color: "#F5A527",
    valor: tendencias,
  },
];
