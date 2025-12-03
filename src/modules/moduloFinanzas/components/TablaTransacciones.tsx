import { memo } from "react";
import type { Transaccion } from "../types/finanzas";
import TableLayout from "../../../layouts/dashBoardLayout/table/tableLayout";
import type { ColumnDef } from "@tanstack/react-table";

const columnsTransacciones: ColumnDef<Transaccion, any>[] = [
  {
    accessorKey: "fecha",
    header: "Fecha",
    cell: ({ getValue }) => new Date(getValue()).toLocaleDateString("es-ES"),
  },
  { accessorKey: "concepto", header: "Concepto" },
  {
    accessorKey: "categoria",
    header: "Categoría",
    cell: ({ getValue }) => (
      <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
        {getValue()}
      </span>
    ),
  },
  {
    accessorKey: "tipo",
    header: "Tipo",
    cell: ({ getValue }) => {
      const t = getValue() as string;
      return (
        <span
          className={`px-2 py-1 rounded text-xs font-medium ${
            t === "Ingreso"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {t}
        </span>
      );
    },
  },
  {
    accessorKey: "monto",
    header: "Monto",
    cell: ({ row }) => {
      const { tipo, monto } = row.original;
      return (
        <span
          className={`font-semibold ${
            tipo === "Ingreso" ? "text-green-600" : "text-red-600"
          }`}
        >
          {tipo === "Ingreso" ? "+" : "-"}₡{monto.toLocaleString()}
        </span>
      );
    },
  },
];

const TablaTransacciones = memo(
  ({ transacciones }: { transacciones: Transaccion[] }) => (
    <TableLayout<Transaccion>
      data={transacciones}
      columns={columnsTransacciones}
      pageSizeInicial={5}
    />
  )
);
TablaTransacciones.displayName = "TablaTransacciones";

export default TablaTransacciones;
