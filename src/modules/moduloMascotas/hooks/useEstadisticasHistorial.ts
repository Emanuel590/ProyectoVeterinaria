import { useMemo } from "react";
import type { HistorialClinico } from "../types/mascota";
import type { VacunaResponse } from "../../moduloVacunas/types/vacunas";
import type { CitasResponse } from "../../moduloCitas/types/citasInfo";

export const useEstadisticasHistorial = (
  historiales: HistorialClinico[],
  vacunas: VacunaResponse[] = [],
  citas: CitasResponse[] = [],
) => {
  // Distribución por servicio aplicado (agrupando citas por su servicio)
  const distribucionEspecies = useMemo(() => {
    const conteo: Record<string, number> = {};

    citas.forEach((c) => {
      const servicio = c.servicio?.trim() || "Sin servicio";
      conteo[servicio] = (conteo[servicio] || 0) + 1;
    });

    return Object.entries(conteo).map(([name, value]) => ({
      name,
      value,
    }));
  }, [citas]);

  // Consultas y vacunas por mes (últimos 6 meses)
  const consultasPorMes = useMemo(() => {
    const meses: Record<string, { name: string; uv: number; pv: number }> = {};
    const hoy = new Date();

    // Generar últimos 6 meses
    for (let i = 5; i >= 0; i--) {
      const fecha = new Date(hoy.getFullYear(), hoy.getMonth() - i, 1);
      const mesNombre = fecha
        .toLocaleDateString("es-ES", { month: "short" })
        .toUpperCase();
      const clave = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, "0")}`;
      meses[clave] = { name: mesNombre, uv: 0, pv: 0 };
    }

    // Contar consultas por mes
    historiales.forEach((h) => {
      const fecha = new Date(h.fecha);
      const clave = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, "0")}`;
      if (meses[clave]) {
        meses[clave].uv += 1;
      }
    });

    // Contar vacunas aplicadas por mes
    vacunas.forEach((v) => {
      const fecha = new Date(v.fechaAplicacion);
      const clave = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, "0")}`;
      if (meses[clave]) {
        meses[clave].pv += 1;
      }
    });

    return Object.values(meses);
  }, [historiales, vacunas]);

  return {
    distribucionEspecies,
    consultasPorMes,
  };
};
