import { useMemo, memo } from "react";
import { type ColumnDef } from "@tanstack/react-table";
import {
  Edit,
  Power,
  PowerOff,
  Trash2,
  Calendar,
  AlertCircle,
  Key,
} from "lucide-react";
import type { Empleado } from "../types/empleado";
import TableLayout from "../../../layouts/dashBoardLayout/table/tableLayout";
import Button from "../../../global/components/Button";

interface TablaEmpleadosRefactorProps {
  empleados: Empleado[];
  onEditar: (empleado: Empleado) => void;
  onCambiarEstado: (id: string, nuevoEstado: "Activo" | "Inactivo") => void;
  onVerHorario: (empleado: Empleado) => void;
  onRegistrarIncapacidad: (empleado: Empleado) => void;
  onCambiarContrasena: (empleado: Empleado) => void;
  onEliminar?: (id: string) => void;
  cargando?: boolean;
}

const TablaEmpleadosRefactor = memo(
  ({
    empleados,
    onEditar,
    onCambiarEstado,
    onVerHorario,
    onRegistrarIncapacidad,
    onCambiarContrasena,
    onEliminar,
    cargando,
  }: TablaEmpleadosRefactorProps) => {
    const obtenerBadgeEstado = (estado: string) => {
      const clases = {
        Activo: "bg-green-100 text-green-800",
        Inactivo: "bg-red-100 text-red-800",
        "Baja Temporal": "bg-yellow-100 text-yellow-800",
      };
      return (
        clases[estado as keyof typeof clases] || "bg-gray-100 text-gray-800"
      );
    };

    const obtenerBadgeRol = (rol: string) => {
      const clases = {
        Administrador: "bg-purple-100 text-purple-800",
        Veterinario: "bg-blue-100 text-blue-800",
        Recepcionista: "bg-teal-100 text-teal-800",
        Asistente: "bg-orange-100 text-orange-800",
      };
      return clases[rol as keyof typeof clases] || "bg-gray-100 text-gray-800";
    };

    const columns = useMemo<ColumnDef<Empleado, any>[]>(
      () => [
        {
          header: "ID",
          accessorKey: "id",
          cell: ({ getValue }) => (
            <span className="text-sm font-medium text-gray-900">
              {getValue()}
            </span>
          ),
        },
        {
          header: "Nombre Completo",
          accessorKey: "nombre",
          cell: ({ row }) => (
            <div>
              <div className="text-sm font-medium text-gray-900">
                {row.original.nombre} {row.original.apellidos}
              </div>
              {row.original.especialidad && (
                <div className="text-sm text-gray-500">
                  {row.original.especialidad}
                </div>
              )}
            </div>
          ),
        },
        {
          header: "Email",
          accessorKey: "email",
          cell: ({ getValue }) => (
            <span className="text-sm text-gray-500">{getValue()}</span>
          ),
        },
        {
          header: "Rol",
          accessorKey: "rol",
          cell: ({ getValue }) => {
            const rol = getValue() as string;
            return (
              <span
                className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${obtenerBadgeRol(
                  rol
                )}`}
              >
                {rol}
              </span>
            );
          },
        },
        {
          header: "Estado",
          accessorKey: "estado",
          cell: ({ getValue }) => {
            const estado = getValue() as string;
            return (
              <span
                className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${obtenerBadgeEstado(
                  estado
                )}`}
              >
                {estado}
              </span>
            );
          },
        },
        {
          header: "Teléfono",
          accessorKey: "telefono",
          cell: ({ getValue }) => (
            <span className="text-sm text-gray-500">{getValue()}</span>
          ),
        },
        {
          header: "Acciones",
          id: "acciones",
          cell: ({ row }) => {
            const empleado = row.original;
            return (
              <div className="flex justify-end gap-2 flex-wrap">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onVerHorario(empleado)}
                  icon={<Calendar className="w-4 h-4" />}
                  className="bg-purple-50 text-purple-700 border border-purple-200 hover:bg-purple-100"
                  title="Mi Horario"
                >
                  Horario
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onRegistrarIncapacidad(empleado)}
                  icon={<AlertCircle className="w-4 h-4" />}
                  className="bg-orange-50 text-orange-700 border border-orange-200 hover:bg-orange-100"
                  title="Registrar Incapacidad"
                >
                  Incapacidad
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onCambiarContrasena(empleado)}
                  icon={<Key className="w-4 h-4" />}
                  className="bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100"
                  title="Cambiar Contraseña"
                >
                  Contraseña
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onEditar(empleado)}
                  icon={<Edit className="w-4 h-4" />}
                  className="bg-[#30618C]/10 text-[#30618C] border border-[#30618C]/30 hover:bg-[#30618C]/20"
                  title="Editar"
                >
                  Editar
                </Button>
                {empleado.estado === "Activo" ? (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onCambiarEstado(empleado.id, "Inactivo")}
                    icon={<PowerOff className="w-4 h-4" />}
                    className="bg-red-50 text-red-700 border border-red-200 hover:bg-red-100"
                    title="Desactivar"
                  >
                    Desactivar
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onCambiarEstado(empleado.id, "Activo")}
                    icon={<Power className="w-4 h-4" />}
                    className="bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"
                    title="Reactivar"
                  >
                    Activar
                  </Button>
                )}
                {onEliminar && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onEliminar(empleado.id)}
                    icon={<Trash2 className="w-4 h-4" />}
                    className="bg-gray-50 text-gray-700 border border-gray-200 hover:bg-gray-100"
                    title="Eliminar"
                  >
                    Eliminar
                  </Button>
                )}
              </div>
            );
          },
        },
      ],
      [
        onEditar,
        onCambiarEstado,
        onVerHorario,
        onRegistrarIncapacidad,
        onCambiarContrasena,
        onEliminar,
      ]
    );

    if (cargando) {
      return (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <p className="text-gray-500">Cargando empleados...</p>
        </div>
      );
    }

    if (empleados.length === 0) {
      return (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <p className="text-gray-500">No hay resultados para esta búsqueda</p>
        </div>
      );
    }

    return (
      <TableLayout<Empleado>
        data={empleados}
        columns={columns}
        pageSizeInicial={10}
      />
    );
  }
);

TablaEmpleadosRefactor.displayName = "TablaEmpleadosRefactor";

export default TablaEmpleadosRefactor;
