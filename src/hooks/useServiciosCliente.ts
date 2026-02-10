import { useState, useEffect, useCallback } from 'react';
import { serviciosClienteService, type ServicioDetallado } from '../services/serviciosCliente.service';

export const useServiciosCliente = () => {
  const [servicios, setServicios] = useState<ServicioDetallado[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cargarServicios = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await serviciosClienteService.obtenerServiciosDisponibles();
      setServicios(data);
    } catch (err) {
      setError('Error al cargar los servicios');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargarServicios();
  }, [cargarServicios]);

  return { servicios, loading, error, recargar: cargarServicios };
};
