import { useState, useMemo } from "react";
import type { BotAnalyticsResumen } from "../types/botAnalyticsInfo";

export type FiltroRespondida = "todas" | "si" | "no";
export type ModoFecha = "mes" | "rango";

export type FiltrosBotAnalytics = {
  palabraClave: string;
  respondida: FiltroRespondida;
  modoFecha: ModoFecha;
  fechaDesde: string;
  fechaHasta: string;
  mes: string; // "YYYY-MM"
};

const FILTROS_INICIALES: FiltrosBotAnalytics = {
  palabraClave: "",
  respondida: "todas",
  modoFecha: "mes",
  fechaDesde: "",
  fechaHasta: "",
  mes: "",
};

export const useFiltroBotAnalytics = (datos: BotAnalyticsResumen[]) => {
  const [filtros, setFiltros] =
    useState<FiltrosBotAnalytics>(FILTROS_INICIALES);

  const datosFiltrados = useMemo(() => {
    return datos.filter((item) => {
      // Filtro por palabra clave
      if (filtros.palabraClave.trim()) {
        if (
          !item.pregunta
            .toLowerCase()
            .includes(filtros.palabraClave.toLowerCase())
        ) {
          return false;
        }
      }

      // Filtro por respondida
      if (filtros.respondida === "si" && !item.fueRespondida) return false;
      if (filtros.respondida === "no" && item.fueRespondida) return false;

      // Filtro por fecha (basado en ultimaVez)
      if (filtros.modoFecha === "rango") {
        const fechaItem = new Date(item.ultimaVez);
        if (filtros.fechaDesde) {
          if (fechaItem < new Date(filtros.fechaDesde)) return false;
        }
        if (filtros.fechaHasta) {
          const hasta = new Date(filtros.fechaHasta);
          hasta.setHours(23, 59, 59, 999);
          if (fechaItem > hasta) return false;
        }
      } else if (filtros.modoFecha === "mes" && filtros.mes) {
        const [anio, mes] = filtros.mes.split("-").map(Number);
        const fechaItem = new Date(item.ultimaVez);
        if (
          fechaItem.getFullYear() !== anio ||
          fechaItem.getMonth() + 1 !== mes
        ) {
          return false;
        }
      }

      return true;
    });
  }, [datos, filtros]);

  const actualizarFiltro = <K extends keyof FiltrosBotAnalytics>(
    campo: K,
    valor: FiltrosBotAnalytics[K],
  ) => setFiltros((prev) => ({ ...prev, [campo]: valor }));

  const limpiarFiltros = () => setFiltros(FILTROS_INICIALES);

  const hayFiltrosActivos =
    filtros.palabraClave !== "" ||
    filtros.respondida !== "todas" ||
    (filtros.modoFecha === "rango" &&
      (filtros.fechaDesde !== "" || filtros.fechaHasta !== "")) ||
    (filtros.modoFecha === "mes" && filtros.mes !== "");

  return {
    filtros,
    datosFiltrados,
    actualizarFiltro,
    limpiarFiltros,
    hayFiltrosActivos,
  };
};
