import { useMemo } from 'react';
import type { HistorialClinico } from '../types/mascota';
import type { VacunaResponse } from '../../moduloVacunas/types/vacunas';
import { Stethoscope, HeartPulse, Syringe, AlertCircle } from "lucide-react";

interface MetricaMascota {
  titulo: string;
  valor: number;
  cambio: number;
  icono: any;
  color: string;
}

/**
 * Hook personalizado para calcular métricas en tiempo real desde los datos de la BD
 * 
 * @param totalMascotas - Número total de mascotas registradas
 * @param historiales - Array de historiales clínicos
 * @param vacunas - Array de vacunas aplicadas
 * @returns Array de métricas con valores calculados dinámicamente
 */
export const useMetricasMascotas = (
  totalMascotas: number,
  historiales: HistorialClinico[],
  vacunas: VacunaResponse[]
) => {
  const metricas: MetricaMascota[] = useMemo(() => {
    const now = new Date();
    const mesActual = now.getMonth();
    const anioActual = now.getFullYear();

    // 1. Total Mascotas
    // Muestra el número total de mascotas registradas en el sistema
    const totalMascotasMetrica = {
      titulo: "Total Mascotas",
      valor: totalMascotas,
      cambio: 0, // TODO: Calcular cambio comparando con mes anterior
      icono: HeartPulse,
      color: "#10B981",
    };

    // 2. Consultas del Mes
    // Cuenta solo los historiales clínicos del mes actual
    const consultasDelMes = historiales.filter(h => {
      const fechaHistorial = new Date(h.fecha);
      return fechaHistorial.getMonth() === mesActual && 
             fechaHistorial.getFullYear() === anioActual;
    }).length;

    const consultasMetrica = {
      titulo: "Consultas del Mes",
      valor: consultasDelMes,
      cambio: 0, // TODO: Comparar con mes anterior
      icono: Stethoscope,
      color: "#3B82F6",
    };

    // 3. Vacunas Aplicadas
    // Muestra el total de vacunas registradas en el sistema
    const vacunasAplicadasMetrica = {
      titulo: "Vacunas Aplicadas",
      valor: vacunas.length,
      cambio: 0, // TODO: Comparar con total anterior
      icono: Syringe,
      color: "#8B5CF6",
    };

    // 4. Alertas Activas
    // Cuenta vacunas vencidas o próximas a vencer (≤7 días)
    const vacunasVencidas = vacunas.filter(v => {
      const proximaAplicacion = new Date(v.proximaAplicacion);
      const diasParaVencer = Math.ceil((proximaAplicacion.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      
      // Alerta si está vencida (días negativos) o vence en los próximos 7 días
      return diasParaVencer <= 7;
    }).length;

    const alertasMetrica = {
      titulo: "Alertas Activas",
      valor: vacunasVencidas,
      cambio: 0, // El cambio no es relevante para alertas
      icono: AlertCircle,
      color: "#EF4444",
    };

    return [
      totalMascotasMetrica,
      consultasMetrica,
      vacunasAplicadasMetrica,
      alertasMetrica
    ];
  }, [totalMascotas, historiales, vacunas]);

  return metricas;
};
