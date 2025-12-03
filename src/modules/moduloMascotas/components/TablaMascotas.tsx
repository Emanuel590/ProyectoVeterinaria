import { memo, useMemo } from "react";
import type { Mascota } from "../types/mascota";
import TableLayout from "../../../layouts/dashBoardLayout/table/tableLayout";
import Button from "../../../global/components/Button";
import { Edit, Power, PowerOff } from "lucide-react";
import type { ColumnDef } from "@tanstack/react-table";

const TablaMascotas = memo(
  ({
    mascotas,
    onEditar,
    onSolicitarEstado,
  }: {
    mascotas: Mascota[];
    onEditar: (m: Mascota) => void;
    onSolicitarEstado: (m: Mascota) => void;
  }) => {
    const columns = useMemo<ColumnDef<Mascota>[]>(
      () => [
        { accessorKey: "nombre", header: "Nombre" },
        {
          accessorKey: "especie",
          header: "Especie",
          cell: ({ getValue }) => (
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
              {getValue() as string}
            </span>
          ),
        },
        { accessorKey: "raza", header: "Raza" },
        {
          accessorKey: "edad",
          header: "Edad",
          cell: ({ getValue }) => `${getValue() as number} años`,
        },
        { accessorKey: "clienteNombre", header: "Dueño" },
        {
          accessorKey: "estado",
          header: "Estado",
          cell: ({ getValue }) => {
            const estado = getValue() as string;
            const colores: Record<string, string> = {
              Activa: "bg-green-100 text-green-700",
              Inactiva: "bg-gray-100 text-gray-700",
              Fallecida: "bg-red-100 text-red-700",
            };
            return (
              <span
                className={`px-2 py-1 rounded text-xs font-medium ${
                  colores[estado] || "bg-gray-100 text-gray-700"
                }`}
              >
                {estado}
              </span>
            );
          },
        },
        {
          accessorKey: "fechaRegistro",
          header: "Fecha Registro",
          cell: ({ getValue }) =>
            new Date(getValue() as string).toLocaleDateString("es-CR"),
        },
        {
          id: "acciones",
          header: "Acciones",
          cell: ({ row }) => {
            const m = row.original;
            const activa = m.estado === "Activa";
            return (
              <div className="flex justify-end gap-2 flex-wrap">
                <Button
                  size="sm"
                  variant="ghost"
                  icon={<Edit className="w-4 h-4" />}
                  className="bg-[#30618C]/10 text-[#30618C] border border-[#30618C]/30 hover:bg-[#30618C]/20"
                  title="Editar"
                  onClick={() => onEditar(m)}
                >
                  Editar
                </Button>
                {activa ? (
                  <Button
                    size="sm"
                    variant="ghost"
                    icon={<PowerOff className="w-4 h-4" />}
                    className="bg-red-50 text-red-700 border border-red-200 hover:bg-red-100"
                    title="Inactivar"
                    onClick={() => onSolicitarEstado(m)}
                  >
                    Inactivar
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant="ghost"
                    icon={<Power className="w-4 h-4" />}
                    className="bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"
                    title="Activar"
                    onClick={() => onSolicitarEstado(m)}
                  >
                    Activar
                  </Button>
                )}
              </div>
            );
          },
        },
      ],
      [onEditar, onSolicitarEstado]
    );

    return (
      <TableLayout<Mascota>
        data={mascotas}
        columns={columns as any}
        pageSizeInicial={5}
      />
    );
  }
);

TablaMascotas.displayName = "TablaMascotas";

export default TablaMascotas;
