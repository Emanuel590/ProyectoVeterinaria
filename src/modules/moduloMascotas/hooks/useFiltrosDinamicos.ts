import { useMemo } from 'react';
import type { Mascota, HistorialClinico } from '../types/mascota';
import type { VacunaResponse } from '../../moduloVacunas/types/vacunas';


export const useFiltrosEspecies = (mascotas: Mascota[]) => {
  return useMemo(() => {
    const especiesUnicas = new Set<string>();
    mascotas.forEach(m => {
      if (m.especie && m.especie.trim() !== '') {
        especiesUnicas.add(m.especie);
      }
    });
    return Array.from(especiesUnicas).sort();
  }, [mascotas]);
};


export const useFiltrosTiposHistorial = (historiales: HistorialClinico[]) => {
  return useMemo(() => {
    const tiposUnicos = new Set<string>();
    historiales.forEach(h => {
      if (h.tipo && h.tipo.trim() !== '') {
        tiposUnicos.add(h.tipo);
      }
    });
    return Array.from(tiposUnicos).sort();
  }, [historiales]);
};


export const useFiltrosTiposVacunas = (vacunas: VacunaResponse[]) => {
  return useMemo(() => {
    const tiposUnicos = new Set<string>();
    vacunas.forEach(v => {
      if (v.tipoVacunaNombre && v.tipoVacunaNombre.trim() !== '') {
        tiposUnicos.add(v.tipoVacunaNombre);
      }
    });
    return Array.from(tiposUnicos).sort();
  }, [vacunas]);
};
