import { Stethoscope, Pill, Syringe } from 'lucide-react';
import type { HistorialClinico } from '../types/mascota';

export interface TipoConfig {
  color: string;
  bgColor: string;
  badgeClass: string;
  icon: typeof Stethoscope;
  label: string;
}

export const historialTipoConfig: Record<string, TipoConfig> = {
  'Consulta': {
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    badgeClass: 'badge-info',
    icon: Stethoscope,
    label: 'Consulta',
  },
  'Tratamiento': {
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
    badgeClass: 'badge-warning',
    icon: Pill,
    label: 'Tratamiento',
  },
  'Vacuna': {
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    badgeClass: 'badge-success',
    icon: Syringe,
    label: 'Vacuna',
  },
};

export const getTipoConfig = (tipo: string | undefined): TipoConfig => {
  return historialTipoConfig[tipo || 'Consulta'] || historialTipoConfig['Consulta'];
};
