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

interface TablaEmpleadosProps {
  empleados: Empleado[];
  onEditar: (empleado: Empleado) => void;
  onCambiarEstado: (id: string, nuevoEstado: "Activo" | "Inactivo") => void;
  onVerHorario: (empleado: Empleado) => void;
  onRegistrarIncapacidad: (empleado: Empleado) => void;
  onCambiarContrasena: (empleado: Empleado) => void;
  onEliminar?: (id: string) => void;
  cargando?: boolean;
}

const TablaEmpleados = ({
  empleados,
  onEditar,
  onCambiarEstado,
  onVerHorario,
  onRegistrarIncapacidad,
  onCambiarContrasena,
  onEliminar,
  cargando,
}: TablaEmpleadosProps) => {
  const obtenerBadgeEstado = (estado: string) => {
    const clases = {
      Activo: "bg-green-100 text-green-800",
      Inactivo: "bg-red-100 text-red-800",
      "Baja Temporal": "bg-yellow-100 text-yellow-800",
    };
    return clases[estado as keyof typeof clases] || "bg-gray-100 text-gray-800";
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
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Nombre Completo
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Rol
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Estado
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Teléfono
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {empleados.map((empleado) => (
              <tr key={empleado.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {empleado.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {empleado.nombre} {empleado.apellidos}
                  </div>
                  {empleado.especialidad && (
                    <div className="text-sm text-gray-500">
                      {empleado.especialidad}
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {empleado.email}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${obtenerBadgeRol(
                      empleado.rol
                    )}`}
                  >
                    {empleado.rol}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${obtenerBadgeEstado(
                      empleado.estado
                    )}`}
                  >
                    {empleado.estado}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {empleado.telefono}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex justify-end gap-2 flex-wrap">
                    <button
                      onClick={() => onVerHorario(empleado)}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
                        bg-purple-50 text-purple-700 border border-purple-200 
                        shadow-sm hover:bg-purple-100 hover:shadow-md 
                        transition-all duration-150 text-xs font-medium"
                      title="Mi Horario"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Horario</span>
                    </button>
                    <button
                      onClick={() => onRegistrarIncapacidad(empleado)}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
                        bg-orange-50 text-orange-700 border border-orange-200 
                        shadow-sm hover:bg-orange-100 hover:shadow-md 
                        transition-all duration-150 text-xs font-medium"
                      title="Registrar Incapacidad"
                    >
                      <AlertCircle className="w-4 h-4" />
                      <span>Incapacidad</span>
                    </button>
                    <button
                      onClick={() => onCambiarContrasena(empleado)}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
                        bg-indigo-50 text-indigo-700 border border-indigo-200 
                        shadow-sm hover:bg-indigo-100 hover:shadow-md 
                        transition-all duration-150 text-xs font-medium"
                      title="Cambiar Contraseña"
                    >
                      <Key className="w-4 h-4" />
                      <span>Contraseña</span>
                    </button>
                    <button
                      onClick={() => onEditar(empleado)}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
                        bg-[#30618C]/10 text-[#30618C] border border-[#30618C]/30 
                        shadow-sm hover:bg-[#30618C]/20 hover:shadow-md 
                        transition-all duration-150 text-xs font-medium"
                      title="Editar"
                    >
                      <Edit className="w-4 h-4" />
                      <span>Editar</span>
                    </button>
                    {empleado.estado === "Activo" ? (
                      <button
                        onClick={() => onCambiarEstado(empleado.id, "Inactivo")}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
                          bg-red-50 text-red-700 border border-red-200 
                          shadow-sm hover:bg-red-100 hover:shadow-md 
                          transition-all duration-150 text-xs font-medium"
                        title="Desactivar"
                      >
                        <PowerOff className="w-4 h-4" />
                        <span>Desactivar</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => onCambiarEstado(empleado.id, "Activo")}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
                          bg-emerald-50 text-emerald-700 border border-emerald-200 
                          shadow-sm hover:bg-emerald-100 hover:shadow-md 
                          transition-all duration-150 text-xs font-medium"
                        title="Reactivar"
                      >
                        <Power className="w-4 h-4" />
                        <span>Activar</span>
                      </button>
                    )}
                    {onEliminar && (
                      <button
                        onClick={() => onEliminar(empleado.id)}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
                          bg-gray-50 text-gray-700 border border-gray-200 
                          shadow-sm hover:bg-gray-100 hover:shadow-md 
                          transition-all duration-150 text-xs font-medium"
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Eliminar</span>
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TablaEmpleados;
