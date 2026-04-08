import type { ColumnDef } from "@tanstack/react-table";
import { Edit, Ellipsis } from "lucide-react";
import type { EmpleadosResponse } from "../types/empleadoType";

export const columnsEmpleado = (
  onEdit: (id: string) => void,
  onAcciones: (empleado: EmpleadosResponse) => void
): ColumnDef<EmpleadosResponse, any>[] => [
  {
    header: "Nombre Completo",
    accessorKey: "nombre",
    cell: ({ row }) => (
      <div className="text-sm font-medium text-gray-900">{row.original.nombre}</div>
    ),
  },
  {
    header: "Email",
    accessorKey: "correo",
    cell: ({ getValue }) => (
      <span className="text-sm text-gray-900">{String(getValue() ?? "")}</span>
    ),
  },
  {
    header: "Teléfono",
    accessorKey: "telefono",
    cell: ({ getValue }) => (
      <span className="text-sm text-gray-900">{String(getValue() ?? "")}</span>
    ),
  },
  {
    header: "Estado",
    accessorKey: "estado",
    cell: ({ getValue }) => {
      const estado = String(getValue() ?? "");
      const esActivo = estado.toLowerCase() === "activo";
      return (
        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
          esActivo ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
        }`}>
          {estado}
        </span>
      );
    },
  },
  {
    header: "Acciones",
    id: "acciones",
    cell: ({ row }) => {
      const empleado = row.original;
      return (
        <div className="flex items-center gap-2">
          <button type="button"
            onClick={() => onEdit(empleado.empleadoID)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full
              bg-[#30618C]/10 text-[#30618C] border border-[#30618C]/30
              hover:bg-[#30618C]/20 transition-all text-xs font-medium">
            <Edit className="w-4 h-4" />
            <span>Editar</span>
          </button>
          <button type="button"
            onClick={() => {
              onAcciones(empleado);
              (document.getElementById("modal-acciones") as HTMLDialogElement | null)?.showModal();
            }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-2xl
              bg-[#278A71]/10 text-[#278A71] border border-[#278A71]/30
              hover:bg-[#278A71]/20 transition-all text-xs font-medium">
            <Ellipsis className="w-4 h-4" />
          </button>
        </div>
      );
    },
  },
];