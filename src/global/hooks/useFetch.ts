import { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";

export const useFetch = <T = unknown>(url: string) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  const controllerRef = useRef<AbortController | null>(null);

  const fullUrl = useMemo(() => `${import.meta.env.VITE_API_URL}/${url}`, [url]);

  const refetch = async () => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      setLoading(true);
      setError(null);
      const res = await axios.get<T>(fullUrl, { signal: controller.signal });
      setData(res.data);
    } catch (e) {
      if ((e as any)?.name !== "CanceledError") setError(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refetch();
    
    return () => controllerRef.current?.abort();
  }, [fullUrl]);

  return { data, loading, error, refetch };
};
