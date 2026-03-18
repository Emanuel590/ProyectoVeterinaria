import { useState, useEffect } from "react";
import { vacunasService } from "../services/vacunas.service";
import type { VacunaResponse, TipoVacunaResponse } from "../types/vacunas";

/**
 * Hook para obtener todas las vacunas
 */
export const useVacunas = () => {
  const [vacunas, setVacunas] = useState<VacunaResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchVacunas = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await vacunasService.obtenerTodas();
      setVacunas(data);
    } catch (err) {
      setError("Error al cargar las vacunas");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVacunas();
  }, []);

  return { vacunas, loading, error, refetch: fetchVacunas };
};

/**
 * Hook para obtener vacunas de una mascota específica
 */
export const useVacunasPorMascota = (mascotaID: string | null) => {
  const [vacunas, setVacunas] = useState<VacunaResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchVacunas = async () => {
    if (!mascotaID) {
      setVacunas([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await vacunasService.obtenerPorMascota(mascotaID);
      setVacunas(data);
    } catch (err) {
      setError("Error al cargar las vacunas de la mascota");
      setVacunas([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVacunas();
  }, [mascotaID]);

  return { vacunas, loading, error, refetch: fetchVacunas };
};

/**
 * Hook para obtener vacunas vencidas
 */
export const useVacunasVencidas = () => {
  const [vacunas, setVacunas] = useState<VacunaResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchVacunasVencidas = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await vacunasService.obtenerVencidas();
      setVacunas(data);
    } catch (err) {
      setError("Error al cargar las vacunas vencidas");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVacunasVencidas();
  }, []);

  return { vacunas, loading, error, refetch: fetchVacunasVencidas };
};

/**
 * Hook para obtener vacunas de un cliente
 */
export const useVacunasPorCliente = (clienteID: string | null) => {
  const [vacunas, setVacunas] = useState<VacunaResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchVacunas = async () => {
    if (!clienteID) {
      setVacunas([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await vacunasService.obtenerPorCliente(clienteID);
      setVacunas(data);
    } catch (err) {
      setError("Error al cargar las vacunas del cliente");
      setVacunas([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVacunas();
  }, [clienteID]);

  return { vacunas, loading, error, refetch: fetchVacunas };
};

/**
 * Hook para obtener el catálogo de tipos de vacunas
 */
export const useTiposVacunas = () => {
  const [tiposVacunas, setTiposVacunas] = useState<TipoVacunaResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTiposVacunas = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await vacunasService.obtenerTiposVacunas();
      setTiposVacunas(data);
    } catch (err) {
      setError("Error al cargar los tipos de vacunas");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTiposVacunas();
  }, []);

  return { tiposVacunas, loading, error, refetch: fetchTiposVacunas };
};

/**
 * Hook para obtener tipos de vacunas activas desde inventario (stock > 0)
 */
export const useTiposVacunasInventario = () => {
  const [tiposVacunas, setTiposVacunas] = useState<TipoVacunaResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTipos = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await vacunasService.obtenerTiposVacunasInventario();
      setTiposVacunas(data);
    } catch (err) {
      setError("Error al cargar las vacunas de inventario");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTipos();
  }, []);

  return { tiposVacunas, loading, error, refetch: fetchTipos };
};
