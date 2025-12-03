import { Search } from "lucide-react";
import type {
  FiltrosEmpleado,
  RolEmpleado,
  EstadoEmpleado,
} from "../types/empleado";

interface FiltroEmpleadosProps {
  filtros: FiltrosEmpleado;
  onFiltrosChange: (filtros: FiltrosEmpleado) => void;
}

const FiltroEmpleados = ({
  filtros,
  onFiltrosChange,
}: FiltroEmpleadosProps) => {
  const roles: (RolEmpleado | "Todos")[] = [
    "Todos",
    "Administrador",
    "Veterinario",
    "Recepcionista",
    "Asistente",
  ];
  const estados: (EstadoEmpleado | "Todos")[] = [
    "Todos",
    "Activo",
    "Inactivo",
    "Baja Temporal",
  ];

  return (
    <div className="mb-6 bg-white p-4 rounded-lg shadow">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Búsqueda */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Buscar por nombre o email..."
            value={filtros.busqueda || ""}
            onChange={(e) =>
              onFiltrosChange({ ...filtros, busqueda: e.target.value })
            }
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Filtro por Rol */}
        <div>
          <select
            value={filtros.rol || "Todos"}
            onChange={(e) =>
              onFiltrosChange({
                ...filtros,
                rol: e.target.value as RolEmpleado | "Todos",
              })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {roles.map((rol) => (
              <option key={rol} value={rol}>
                {rol}
              </option>
            ))}
          </select>
        </div>

        {/* Filtro por Estado */}
        <div>
          <select
            value={filtros.estado || "Todos"}
            onChange={(e) =>
              onFiltrosChange({
                ...filtros,
                estado: e.target.value as EstadoEmpleado | "Todos",
              })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {estados.map((estado) => (
              <option key={estado} value={estado}>
                {estado}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default FiltroEmpleados;
