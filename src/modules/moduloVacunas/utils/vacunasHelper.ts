/**
 * Utilidades para el módulo de Vacunas
 */

import type { VacunaResponse } from '../types/vacunas';

/**
 * Calcula el color del badge según el estado de la vacuna
 */
export const getEstadoColor = (vacuna: VacunaResponse): string => {
  if (vacuna.estaVencida) return 'error';
  if (vacuna.diasParaVencer <= 7 && vacuna.diasParaVencer > 0) return 'warning';
  return 'success';
};

/**
 * Obtiene el texto descriptivo del estado
 */
export const getEstadoTexto = (vacuna: VacunaResponse): string => {
  if (vacuna.estaVencida) return `Vencida hace ${Math.abs(vacuna.diasParaVencer)} días`;
  if (vacuna.diasParaVencer <= 7 && vacuna.diasParaVencer > 0)
    return `Por vencer en ${vacuna.diasParaVencer} días`;
  return `Vigente - Vence en ${vacuna.diasParaVencer} días`;
};

/**
 * Verifica si una mascota tiene vacunas vencidas
 */
export const tieneVacunasVencidas = (vacunas: VacunaResponse[]): boolean => {
  return vacunas.some((v) => v.estaVencida);
};

/**
 * Obtiene las vacunas que están por vencer en los próximos días
 */
export const getVacunasPorVencer = (
  vacunas: VacunaResponse[],
  dias: number = 7
): VacunaResponse[] => {
  return vacunas.filter((v) => !v.estaVencida && v.diasParaVencer > 0 && v.diasParaVencer <= dias);
};

/**
 * Agrupa vacunas por mascota
 */
export const agruparPorMascota = (vacunas: VacunaResponse[]) => {
  return vacunas.reduce((acc, vacuna) => {
    const key = vacuna.mascotaID;
    if (!acc[key]) {
      acc[key] = {
        mascotaID: vacuna.mascotaID,
        nombreMascota: vacuna.nombreMascota || 'Sin nombre',
        vacunas: [],
      };
    }
    acc[key].vacunas.push(vacuna);
    return acc;
  }, {} as Record<string, { mascotaID: string; nombreMascota: string; vacunas: VacunaResponse[] }>);
};

/**
 * Ordena vacunas por fecha de aplicación (más reciente primero)
 */
export const ordenarPorFecha = (vacunas: VacunaResponse[]): VacunaResponse[] => {
  return [...vacunas].sort((a, b) => {
    return new Date(b.fechaAplicacion).getTime() - new Date(a.fechaAplicacion).getTime();
  });
};

/**
 * Filtra vacunas por tipo
 */
export const filtrarPorTipo = (vacunas: VacunaResponse[], tipo: string): VacunaResponse[] => {
  return vacunas.filter((v) => v.tipoVacunaNombre.toLowerCase().includes(tipo.toLowerCase()));
};

/**
 * Genera recomendaciones basadas en vacunas vencidas
 */
export const generarRecomendaciones = (vacunas: VacunaResponse[]): string[] => {
  const recomendaciones: string[] = [];
  const vencidas = vacunas.filter((v) => v.estaVencida);
  const porVencer = getVacunasPorVencer(vacunas, 7);

  if (vencidas.length > 0) {
    recomendaciones.push(
      `${vencidas.length} vacuna(s) vencida(s). Se recomienda agendar una cita urgente.`
    );
  }

  if (porVencer.length > 0) {
    recomendaciones.push(
      `${porVencer.length} vacuna(s) próxima(s) a vencer en los próximos 7 días.`
    );
  }

  return recomendaciones;
};
