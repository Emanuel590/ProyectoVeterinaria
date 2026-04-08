import type { ColumnDef } from "@tanstack/react-table";
import { columnHelper } from "../../../layouts/dashBoardLayout/table/constants/helper";
import type { BotAnalyticsResumen } from "../types/botAnalyticsInfo";
import { Flame } from "lucide-react";

const formatFecha = (iso: string) => {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString("es-CR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const columnsAnalytics: ColumnDef<BotAnalyticsResumen, any>[] = [
  columnHelper<BotAnalyticsResumen>().accessor("pregunta", {
    header: "Pregunta",
    cell: ({ getValue }) => <span className="text-sm">{getValue()}</span>,
  }),
  columnHelper<BotAnalyticsResumen>().accessor("frecuencia", {
    header: "Frecuencia",
    cell: ({ getValue }) => {
      const val = getValue() as number;
      const esTendencia = val >= 10;
      return (
        <span
          className={`px-3 py-1 rounded-3xl font-semibold ${
            esTendencia ? "bg-orange-200 text-orange-800" : "bg-gray-100"
          }`}
        >
          {val}
          {esTendencia && (
            <Flame size={13} className="inline ml-1 text-orange-500" />
          )}
        </span>
      );
    },
  }),
  columnHelper<BotAnalyticsResumen>().accessor("fueRespondida", {
    header: "Respondida",
    cell: ({ getValue }) =>
      getValue() ? (
        <span className="px-3 py-1 bg-green-200 rounded-3xl text-green-800">
          Sí
        </span>
      ) : (
        <span className="px-3 py-1 bg-red-200 rounded-3xl text-red-800">
          No
        </span>
      ),
  }),
  columnHelper<BotAnalyticsResumen>().accessor("primeraVez", {
    header: "Primera vez",
    cell: ({ getValue }) => formatFecha(getValue()),
  }),
  columnHelper<BotAnalyticsResumen>().accessor("ultimaVez", {
    header: "Última vez",
    cell: ({ getValue }) => formatFecha(getValue()),
  }),
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const columnsFallidas: ColumnDef<BotAnalyticsResumen, any>[] =
  columnsAnalytics;
