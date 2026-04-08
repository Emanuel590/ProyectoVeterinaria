import { useState, useEffect } from "react";
import {
  Calendar,
  Users,
  CheckCircle,
  XCircle,
  AlertCircle,
  RefreshCw,
  PawPrint,
} from "lucide-react";
import {
  serviciosClienteService,
  type CitaDetallada,
} from "../../services/serviciosCliente.service";
import { toast } from "react-toastify";
import { useAuth } from "../moduloLogin/components/AuthContext";
import { useFetchID } from "../../global/hooks/useFetchID";

const MisCitas = () => {
  const [citas, setCitas] = useState<CitaDetallada[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtro, setFiltro] = useState<"todas" | "proximas" | "pasadas">(
    "proximas",
  );

  const { usuario } = useAuth();

  const cargarCitas = async () => {
    try {
      setLoading(true);
      const data = await serviciosClienteService.obtenerMisCitas(
        usuario?.userID ?? "",
      );
      setCitas(data);
    } catch (error) {
      toast.error("Error al cargar las citas");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarCitas();
  }, []);

  const formatearFecha = (fecha: string) => {
    const date = new Date(fecha);
    return date.toLocaleDateString("es-CR", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const citasFiltradas = citas.filter((cita) => {
    if (filtro === "proximas") return cita.esProxima;
    if (filtro === "pasadas") return cita.esPasada;
    return true;
  });

  const getEstadoIcon = (nombreEstado: string) => {
    console.log(nombreEstado);
    switch (nombreEstado.toLowerCase()) {
      case "completada":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "cancelada":
        return <XCircle className="w-5 h-5 text-red-600" />;
      case "pendiente":
        return <AlertCircle className="w-5 h-5 text-yellow-600" />;
      default:
        return <Calendar className="w-5 h-5 text-gray-600" />;
    }
  };

  const getEstadoBadge = (nombreEstado: string) => {
    const baseClasses = "px-3 py-1 rounded-full text-xs font-semibold";
    switch (nombreEstado.toLowerCase()) {
      case "completada":
        return `${baseClasses} bg-green-100 text-green-800`;
      case "cancelada":
        return `${baseClasses} bg-red-100 text-red-800`;
      case "pendiente":
        return `${baseClasses} bg-yellow-100 text-yellow-800`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  };

  if (loading) {
    return (
      <main className="bg-[#F5F7FB] min-h-screen flex items-center justify-center pt-6 pb-12">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-3 border-[#3E7FB0] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm text-[#4C5A6D]">Cargando tus citas...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[#F5F7FB] min-h-screen pt-6 pb-12">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase text-[#30618C] bg-[#E3EFFB] px-3 py-1 rounded-full">
            <Calendar size={16} />
            Mis Citas
          </span>
          <h1 className="mt-4 text-3xl sm:text-4xl font-semibold text-[#123553] mb-2">
            Mis Citas Veterinarias
          </h1>
          <p className="text-sm sm:text-base text-[#4C5A6D]">
            Gestiona y consulta todas tus citas programadas
          </p>
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <button
            onClick={() => setFiltro("proximas")}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all shadow-md ${
              filtro === "proximas"
                ? "bg-[#3E7FB0] text-white shadow-lg hover:bg-[#356e97]"
                : "bg-white text-[#4C5A6D] hover:bg-gray-50"
            }`}
          >
            Próximas ({citas.filter((c) => c.esProxima).length})
          </button>
          <button
            onClick={() => setFiltro("pasadas")}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all shadow-md ${
              filtro === "pasadas"
                ? "bg-[#3E7FB0] text-white shadow-lg hover:bg-[#356e97]"
                : "bg-white text-[#4C5A6D] hover:bg-gray-50"
            }`}
          >
            Pasadas ({citas.filter((c) => c.esPasada).length})
          </button>
          <button
            onClick={() => setFiltro("todas")}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all shadow-md ${
              filtro === "todas"
                ? "bg-[#3E7FB0] text-white shadow-lg hover:bg-[#356e97]"
                : "bg-white text-[#4C5A6D] hover:bg-gray-50"
            }`}
          >
            Todas ({citas.length})
          </button>
          <button
            onClick={cargarCitas}
            className="px-5 py-2.5 rounded-xl text-sm font-medium bg-white text-[#4C5A6D] hover:bg-gray-50 transition-all shadow-md flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Actualizar
          </button>
        </div>

        {/* Lista de citas */}
        {citasFiltradas.length === 0 ? (
          <div className="text-center py-16">
            <Calendar className="w-16 h-16 text-[#C7D8EE] mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-[#354258] mb-2">
              No hay citas {filtro === "todas" ? "" : filtro}
            </h3>
            <p className="text-sm text-[#4C5A6D]">
              {filtro === "proximas"
                ? "Aún no tienes citas programadas. ¡Agenda una ahora!"
                : "No se encontraron citas en esta categoría."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {citasFiltradas.map((cita) => (
              <article
                key={cita.citaID}
                className={`bg-white rounded-3xl border border-[#D5E2F5] shadow-md hover:shadow-lg transition-all overflow-hidden ${
                  cita.esPasada ? "opacity-75" : ""
                }`}
              >
                {/* Header con gradiente */}
                <div
                  className={`h-2 bg-gradient-to-r ${
                    cita.esPasada
                      ? "from-yellow-400 to-yellow-600"
                      : cita.esProxima
                        ? "from-[#3E7FB0] to-[#30618C]"
                        : "from-green-500 to-teal-600"
                  }`}
                />

                <div className="p-5">
                  {/* Servicio */}
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-semibold text-[#123553]">
                      {cita.nombreServicio}
                    </h3>
                    {getEstadoIcon(cita.nombreEstado)}
                  </div>

                  {/* Estado */}
                  <div className="mb-4">
                    <span className={getEstadoBadge(cita.nombreEstado)}>
                      {cita.nombreEstado}
                    </span>
                    {cita.esProxima && (
                      <span className="ml-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                        Próxima
                      </span>
                    )}
                    {cita.esPasada && (
                      <span className="ml-2 px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800">
                        Pasada
                      </span>
                    )}
                  </div>

                  {/* Detalles */}
                  <div className="space-y-3 text-xs sm:text-sm text-[#354258]">
                    <div className="flex items-center gap-2">
                      <Calendar
                        size={16}
                        className="text-[#3E7FB0] flex-shrink-0"
                      />
                      <span className="font-medium">
                        {formatearFecha(cita.fecha)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <PawPrint
                        size={16}
                        className="text-[#30618C] flex-shrink-0"
                      />
                      <span>
                        Tipo: <strong>{cita.tipoNombre}</strong>
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Users
                        size={16}
                        className="text-green-600 flex-shrink-0"
                      />
                      <span>{cita.nombreMascota}</span>
                    </div>
                  </div>

                  {/* ID de referencia */}
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-500">
                      ID: {cita.citaID.split("-")[0]}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default MisCitas;
