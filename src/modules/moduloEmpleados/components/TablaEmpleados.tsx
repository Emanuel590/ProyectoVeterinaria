import type { ColumnDef } from "@tanstack/react-table";
import { Edit, Ellipsis } from "lucide-react";
import type { EmpleadosResponse } from "../types/empleadoType";

export const columnsEmpleado = (
  onEdit: (id: string) => void,
  onAcciones: (empleadoId: string, empleadoNombre: string) => void
): ColumnDef<EmpleadosResponse, any>[] => [
  {
    header: "Nombre Completo",
    accessorKey: "nombre",
    cell: ({ row }) => (
      <div>
        <div className="text-sm font-medium text-gray-900">
          {row.original.nombre}
        </div>
      </div>
    ),
  },
  {
    header: "Email",
    accessorKey: "correo",
    cell: ({ getValue }) => (
      <span className="text-sm text-gray-900">
        {String(getValue() ?? "")}
      </span>
    ),
  },
  {
    header: "Teléfono",
    accessorKey: "telefono",
    cell: ({ getValue }) => (
      <span className="text-sm text-gray-900">
        {String(getValue() ?? "")}
      </span>
    ),
  },
  {
    header: "Estado",
    accessorKey: "estado",
    cell: ({ getValue }) => {
      const estado = String(getValue() ?? "");
      return (
        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full">
          {estado}
        </span>
      );
    },
  },
  {
    header: "Acciones",
    id: "acciones",
    cell: ({ row }) => {
      const empleadoID = row.original.empleadoID;
      const nombre = row.original.nombre;

      return (
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full
              border border-emerald-200 shadow-sm hover:bg-emerald-100 hover:shadow-md
              transition-all duration-150 text-xs font-medium cursor-pointer"
          >
            <span>Estado</span>
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full
              bg-[#30618C]/10 text-[#30618C] border border-[#30618C]/30
              shadow-sm hover:bg-[#30618C]/20 hover:shadow-md
              transition-all duration-150 text-xs font-medium cursor-pointer"
            onClick={() => onEdit(empleadoID)}
          >
            <Edit className="w-4 h-4" />
            <span>Editar</span>
          </button>

          {/* CA-3: Al hacer clic guarda el empleado seleccionado antes de abrir el modal */}
          <button
            type="button"
            onClick={() => {
              onAcciones(empleadoID, nombre);
              (
                document.getElementById("modal-acciones") as
                  | HTMLDialogElement
                  | null
              )?.showModal();
            }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-2xl
              bg-[#278A71]/10 text-[#278A71] border border-[#278A71]/30
              shadow-sm hover:bg-[#278A71]/20 hover:shadow-md
              transition-all duration-150 text-xs font-medium cursor-pointer"
          >
            <Ellipsis className="w-4 h-4" />
          </button>
        </div>
      );
    },
  },
];