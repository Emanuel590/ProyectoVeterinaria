import { useEffect, useMemo, useRef, useState } from "react";
import type { useFetchType } from "../types/useFetchType";
import axios from "axios";

export const useFetch = <T = unknown>(url: string): useFetchType<T> => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | "Cancelled Request" | null>(null);

  const controllerRef = useRef<AbortController | null>(null);

  const fullUrl = useMemo(() => {
    return `${import.meta.env.VITE_API_URL}/${url}`;
  }, [url]);

 
  useEffect(() => {
    const abortController = new AbortController();

    controllerRef.current = abortController;

    const run = async () => {
      try {
        setLoading(true);
        setError(null);

        const reponse = await axios.get<T>(fullUrl, {
          signal: abortController.signal,
        });

        setData(reponse.data);
        console.log(reponse.data)
      } catch (error: unknown) {
        if (axios.isCancel(error)) {
          let message: string = error.message;
          setError(new Error(message));
          return;
        }
      } finally {
        setLoading(false);
      }
    };

    run();
    return () => abortController.abort();
  }, [fullUrl]);

  const handleCancelRequest = () => {
    if (controllerRef.current) {
      controllerRef.current.abort();
      setError("Cancelled Request");
      setLoading(false);
    }
  };

  return { data, loading, error, handleCancelRequest };
};
