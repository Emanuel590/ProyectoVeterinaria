import { useState, useCallback } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { historialClinicoService } from '../services/historialClinico.service';
import { historialMapper } from '../utils/historialMapper';
import type { HistorialClinico } from '../types/mascota';

const API_URL = import.meta.env.VITE_API_URL;

export const useHistorialClinico = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const obtenerTodos = useCallback(async (): Promise<HistorialClinico[]> => {
    setLoading(true);
    setError(null);
    try {
      const response = await historialClinicoService.obtenerTodos();
      console.log('Historiales obtenidos:', response);
      
      if (!Array.isArray(response)) {
        console.error('La respuesta no es un array:', response);
        return [];
      }
      
      return response.map(historialMapper.fromAPI);
    } catch (err) {
      console.error('Error en obtenerTodos:', err);
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || err.message);
      } else {
        setError('Error al obtener historiales');
      }
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const obtenerPorMascota = useCallback(async (mascotaId: string): Promise<HistorialClinico[]> => {
    setLoading(true);
    setError(null);
    try {
      const response = await historialClinicoService.obtenerPorMascota(mascotaId);
      
      if (!Array.isArray(response)) {
        console.error('La respuesta no es un array:', response);
        return [];
      }
      
      return response.map(historialMapper.fromAPI);
    } catch (err) {
      console.error('Error en obtenerPorMascota:', err);
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || err.message);
      } else {
        setError('Error al obtener historial');
      }
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const crear = useCallback(async (
    historial: Partial<HistorialClinico>,
    empleadoID: string,
    servicioID: number
  ): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const request = historialMapper.toAPI(historial, empleadoID, servicioID);
      const resultado = await historialClinicoService.crear(request);
      if (resultado) {
        toast.success('Historial clínico agregado exitosamente');
      }
      return resultado;
    } catch (err) {
      console.error('Error en crear:', err);
      if (axios.isAxiosError(err)) {
        const mensaje = err.response?.data?.message || err.message;
        setError(mensaje);
        toast.error(`Error al crear historial: ${mensaje}`);
      } else {
        setError('Error al crear registro');
        toast.error('Error al crear registro');
      }
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const actualizar = useCallback(async (
    historialId: string,
    historial: Partial<HistorialClinico>,
    empleadoID: string,
    servicioID: number
  ): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const request = historialMapper.toAPI(historial, empleadoID, servicioID);
      return await historialClinicoService.actualizar(historialId, request);
    } catch (err) {
      console.error('Error en actualizar:', err);
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || err.message);
      } else {
        setError('Error al actualizar registro');
      }
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const editar = useCallback(async (
    historialId: string,
    historial: Partial<HistorialClinico>,
    empleadoID: string,
    servicioID: number
  ): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const request = historialMapper.toAPI(historial, empleadoID, servicioID);
      
      const response = await fetch(`${API_URL}/HistorialClinico/${historialId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Error al actualizar:', errorData);
        const mensaje = errorData?.message || 'Error al actualizar';
        setError(mensaje);
        toast.error(`Error al actualizar: ${mensaje}`);
        return false;
      }

      await response.json();
      toast.success('Historial actualizado exitosamente');
      return true;
    } catch (err) {
      console.error('Error al editar historial:', err);
      if (err instanceof Error) {
        setError(err.message);
        toast.error(`Error: ${err.message}`);
      } else {
        setError('Error al editar registro');
        toast.error('Error al editar registro');
      }
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const eliminar = useCallback(async (historialId: string): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const resultado = await historialClinicoService.eliminar(historialId);
      if (resultado) {
        toast.success('Historial eliminado exitosamente');
      }
      return resultado;
    } catch (err) {
      console.error('Error en eliminar:', err);
      if (axios.isAxiosError(err)) {
        const mensaje = err.response?.data?.message || err.message;
        setError(mensaje);
        toast.error(`Error al eliminar: ${mensaje}`);
      } else {
        setError('Error al eliminar registro');
        toast.error('Error al eliminar registro');
      }
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    obtenerTodos,
    obtenerPorMascota,
    crear,
    actualizar,
    editar,
    eliminar,
  };
};