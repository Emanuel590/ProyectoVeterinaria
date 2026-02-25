import { useMemo } from 'react';
import type { HistorialClinico } from '../types/mascota';

export const useEstadisticasHistorial = (historiales: HistorialClinico[]) => {
  // Distribución por especie (basado en diagnósticos/tipos)
  const distribucionEspecies = useMemo(() => {
    const conteo: Record<string, number> = {};
    
    historiales.forEach(h => {
      // Por ahora agrupamos por tipo de consulta
      // TODO: Cuando tengamos el endpoint de mascotas, agrupar por especie real
      const tipo = h.tipo || 'Otros';
      conteo[tipo] = (conteo[tipo] || 0) + 1;
    });

    return Object.entries(conteo).map(([name, value]) => ({
      name,
      value,
    }));
  }, [historiales]);

  // Consultas por mes (últimos 6 meses)
  const consultasPorMes = useMemo(() => {
    const meses: Record<string, { name: string; uv: number }> = {};
    const hoy = new Date();
    
    // Generar últimos 6 meses
    for (let i = 5; i >= 0; i--) {
      const fecha = new Date(hoy.getFullYear(), hoy.getMonth() - i, 1);
      const mesNombre = fecha.toLocaleDateString('es-ES', { month: 'short' }).toUpperCase();
      const clave = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}`;
      meses[clave] = { name: mesNombre, uv: 0 };
    }

    // Contar consultas por mes
    historiales.forEach(h => {
      const fecha = new Date(h.fecha);
      const clave = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}`;
      if (meses[clave]) {
        meses[clave].uv += 1;
      }
    });

    return Object.values(meses);
  }, [historiales]);

  return {
    distribucionEspecies,
    consultasPorMes,
  };
};