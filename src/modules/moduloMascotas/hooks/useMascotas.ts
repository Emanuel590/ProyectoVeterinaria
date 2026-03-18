import { useState, useEffect } from "react";
import { mascotasService } from "../services/mascotas.service";
import type { Mascota } from "../types/mascota";

/**
 * Hook para obtener mascotas.
 * - Sin userID: carga todas (admin/empleado)
 * - Con userID: carga solo las del cliente logueado desde el endpoint dedicado
 */
export const useMascotas = (
  incluirInactivas: boolean = false,
  userID?: string,
) => {
  const [mascotas, setMascotas] = useState<Mascota[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const cargar = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = userID
        ? await mascotasService.obtenerPorUsuario(userID)
        : await mascotasService.obtenerTodas(incluirInactivas);
      setMascotas(data);
    } catch (err) {
      setError("Error al cargar las mascotas");
      setMascotas([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargar();
  }, [incluirInactivas, userID]);

  return {
    mascotas,
    loading,
    error,
    recargar: cargar,
    count: mascotas.length,
  };
};

/**
 * Hook para obtener una mascota por ID
 */
export const useMascota = (mascotaID: string | null) => {
  const [mascota, setMascota] = useState<Mascota | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!mascotaID) {
      setMascota(null);
      setLoading(false);
      return;
    }

    const cargar = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await mascotasService.obtenerPorID(mascotaID);
        setMascota(data);
      } catch (err) {
        setError("Error al cargar la mascota");
        setMascota(null);
      } finally {
        setLoading(false);
      }
    };

    cargar();
  }, [mascotaID]);

  return { mascota, loading, error };
};

/**
 * Hook para obtener mascotas por usuario
 */
export const useMascotasPorUsuario = (userID: string | null) => {
  const [mascotas, setMascotas] = useState<Mascota[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const cargar = async () => {
    if (!userID) {
      setMascotas([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await mascotasService.obtenerPorUsuario(userID);
      setMascotas(data);
    } catch (err) {
      setError("Error al cargar las mascotas del usuario");
      setMascotas([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargar();
  }, [userID]);

  return {
    mascotas,
    loading,
    error,
    recargar: cargar,
    count: mascotas.length,
  };
};
