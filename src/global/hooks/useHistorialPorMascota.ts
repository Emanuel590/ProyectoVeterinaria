import { useEffect, useState } from 'react';
import { useHistorialClinico } from '../../modules/moduloMascotas/hooks/useHistorialClinico';
import type { HistorialClinico } from '../../modules/moduloMascotas/types/mascota';

export const useHistorialPorMascota = (mascotaId: string | null) => {
  const { obtenerPorMascota, loading, error } = useHistorialClinico();
  const [historiales, setHistoriales] = useState<HistorialClinico[]>([]);
  const [filtroTipo, setFiltroTipo] = useState<'Todos' | 'Consulta' | 'Tratamiento' | 'Vacuna'>('Todos');

  const cargarHistoriales = async () => {
    if (!mascotaId) return;
    const data = await obtenerPorMascota(mascotaId);
    setHistoriales(data);
  };

  useEffect(() => {
    cargarHistoriales();
  }, [mascotaId]);

  const historialesFiltrados = historiales.filter(h => 
    filtroTipo === 'Todos' ? true : h.tipo === filtroTipo
  );

  return {
    historiales: historialesFiltrados,
    todosLosHistoriales: historiales,
    loading,
    error,
    filtroTipo,
    setFiltroTipo,
    recargar: cargarHistoriales,
  };
};