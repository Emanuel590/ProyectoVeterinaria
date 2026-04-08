import { useEffect, useMemo, useState } from "react";
import { useFetch } from "../../../global/hooks/useFetch";
import type { CitasResponse } from "../../moduloCitas/types/citasInfo";
import type { CalendarType } from "../../../layouts/dashBoardLayout/calendar/types/calendarType";






export const calendarInfo : CalendarType[] = [
    {
        title: "Cita con el veterinario",
        start: new Date(2025, 11, 4, 10, 30),
        end: new Date(2025, 11, 4, 12, 30)
    }
]

export function useCalendarInfo(): CalendarType[] {
    const { data } = useFetch<CitasResponse[]>("Citas");
    const [dataCitas, setDataCitas] = useState<CitasResponse[]>([]);

    useEffect(() => {
        if (data) {
            setDataCitas(data);
        }
    }, [data]);

    return useMemo(() =>
        dataCitas.map((cita) => ({
            title: cita.usuario ?? "Sin título",
            start: new Date(cita.fecha),
            end: new Date(cita.fecha),
        })),
        [dataCitas]
    );
}