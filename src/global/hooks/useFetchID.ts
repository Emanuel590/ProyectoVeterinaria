import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import axios from "axios";

export const useFetchID = <T = unknown>(url: string, id: string | number) => {
    const [dataID, setDataID] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<unknown>(null);

    const controllerRef = useRef<AbortController | null>(null);

    const fullUrl = useMemo(
        () => `${import.meta.env.VITE_API_URL}/${url}/${id}`,
        [url, id]
    );

    const refetchID = useCallback(async () => {
        if (!id && id !== 0) return;

        controllerRef.current?.abort();
        const controller = new AbortController();
        controllerRef.current = controller;

        try {
            setLoading(true);
            setError(null);
            const res = await axios.get<T>(fullUrl, { signal: controller.signal });
            setDataID(res.data);
        } catch (e: any) {
            if (e?.name !== "CanceledError" && e?.code !== "ERR_CANCELED") setError(e);
        } finally {
            setLoading(false);
        }
    }, [fullUrl, id]);

    useEffect(() => {
        refetchID();
        return () => controllerRef.current?.abort();
    }, [refetchID]);

    return { dataID, loading, error, refetchID };
};

