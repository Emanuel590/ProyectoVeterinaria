// Custom hook para gestión de empleados
import { useState, useCallback } from "react";
import type { Empleado, FiltrosEmpleado } from "../types/empleado";
import { obtenerEmpleados } from "../services/empleadoService";

export default function useEmpleados() {
  const [empleados, setEmpleados] = useState<Empleado[]>([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cargar = useCallback(async (filtros?: FiltrosEmpleado) => {
    setCargando(true);
    setError(null);
    try {
      const datos = await obtenerEmpleados(filtros);
      setEmpleados(datos);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error al cargar empleados"
      );
    } finally {
      setCargando(false);
    }
  }, []);

  return {
    empleados,
    cargando,
    error,
    cargar,
  };
}
