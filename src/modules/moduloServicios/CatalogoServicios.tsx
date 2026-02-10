import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, AlertTriangle, CheckCircle, Calendar, ClipboardList, PawPrint, Stethoscope, Heart, Activity, ChevronRight, Syringe, Bug, Pill, Ambulance } from 'lucide-react';
import { serviciosService, type Servicio } from '../../services/servicios.service';
import { toast } from 'react-toastify';
import ModalAgendarCita from './components/ModalAgendarCita';

// Servicios que requieren pre-aprobación
const SERVICIOS_PREAPROBACION = ['Cirugía', 'Emergencia'];

// Mapeo de iconos por tipo de servicio
const ICONOS_SERVICIOS: Record<string, any> = {
  'Consulta General': Stethoscope,
  'Control Rutinario': Activity,
  'Emergencia': Ambulance,
  'Seguimiento': ChevronRight,
  'Cirugía': Heart,
  'Vacunación': Syringe,
  'Desparasitación': Bug,
  'Tratamiento': Pill,
};

const CatalogoServicios = () => {
  const navigate = useNavigate();
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [servicioSeleccionado, setServicioSeleccionado] = useState<Servicio | null>(null);
  const [modalAbierto, setModalAbierto] = useState(false);

  useEffect(() => {
    const cargarServicios = async () => {
      try {
        setLoading(true);
        const data = await serviciosService.obtenerServiciosActivos();
        setServicios(data);
        setError(null);
      } catch (err) {
        console.error('Error al cargar servicios:', err);
        setError('Error al cargar los servicios');
        toast.error('Error al cargar los servicios');
      } finally {
        setLoading(false);
      }
    };
    cargarServicios();
  }, []);

  const handleSeleccionarServicio = (servicio: Servicio) => {
    const requierePreAprobacion = SERVICIOS_PREAPROBACION.includes(servicio.nombre);
    
    if (requierePreAprobacion) {
      // Solo mostrar mensaje, no abrir modal
      toast.warning(`El servicio "${servicio.nombre}" requiere pre-aprobación. Por favor, contacta directamente con la veterinaria.`);
    } else {
      setServicioSeleccionado(servicio);
      setModalAbierto(true);
    }
  };

  const getDuracion = (nombreServicio: string): number => {
    return SERVICIOS_PREAPROBACION.includes(nombreServicio) ? 120 : 60;
  };

  const obtenerIcono = (nombreServicio: string) => {
    const IconoComponente = ICONOS_SERVICIOS[nombreServicio] || PawPrint;
    return IconoComponente;
  };

  if (loading) {
    return (
      <main className="bg-[#F5F7FB] min-h-screen flex items-center justify-center pt-6 pb-12">
        <div className="text-center">
          <div className="w-12 h-12 border-3 border-[#3E7FB0] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-sm text-[#4C5A6D]">Cargando servicios...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="bg-[#F5F7FB] min-h-screen pt-6 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-red-50 border border-red-200 rounded-2xl px-4 py-3 flex items-start gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-red-800">
              <p className="font-semibold">Error al cargar servicios</p>
              <p>{error}</p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (servicios.length === 0) {
    return (
      <main className="bg-[#F5F7FB] min-h-screen pt-6 pb-12">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <PawPrint className="w-16 h-16 text-[#C7D8EE] mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-[#354258] mb-2">
              No hay servicios disponibles
            </h3>
            <p className="text-sm text-[#4C5A6D]">
              Por favor, contacta con la veterinaria para más información.
            </p>
          </div>
        </section>
      </main>
    );
  }

  const serviciosSinRestriccion = servicios.filter(s => !SERVICIOS_PREAPROBACION.includes(s.nombre));
  const serviciosConRestriccion = servicios.filter(s => SERVICIOS_PREAPROBACION.includes(s.nombre));

  return (
    <main className="bg-[#F5F7FB] min-h-screen pt-6 pb-12">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase text-[#30618C] bg-[#E3EFFB] px-3 py-1 rounded-full">
            <PawPrint size={16} />
            Servicios Veterinarios
          </span>

          <h1 className="mt-4 text-3xl sm:text-4xl font-semibold text-[#123553]">
            Nuestros Servicios 🐾
          </h1>

          <p className="mt-2 text-sm sm:text-base text-[#4C5A6D] max-w-2xl">
            Descubre los servicios veterinarios que ofrecemos para el cuidado de tu mascota.
            Selecciona un servicio para agendar tu cita.
          </p>
          
          {/* Botón para ver mis citas */}
          <div className="mt-5">
            <button
              onClick={() => navigate('/mis-citas')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3E7FB0] text-white text-sm font-medium shadow-md hover:shadow-lg hover:bg-[#356e97] transition-all"
            >
              <ClipboardList size={18} />
              Ver Mis Citas
            </button>
          </div>
        </div>

        {/* Servicios sin restricción */}
        <div className="mb-10">
          <h2 className="text-xl sm:text-2xl font-semibold text-[#123553] mb-5 flex items-center gap-2">
            <CheckCircle size={20} className="text-green-600" />
            Servicios Disponibles
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {serviciosSinRestriccion.map((servicio) => {
              const Icono = obtenerIcono(servicio.nombre);
              return (
                <article
                  key={servicio.servicioID}
                  className="bg-white rounded-3xl border border-[#D5E2F5] shadow-md hover:shadow-lg transition-all overflow-hidden group cursor-pointer flex flex-col h-full"
                  onClick={() => handleSeleccionarServicio(servicio)}
                >
                  <div className="h-2 bg-gradient-to-r from-[#3E7FB0] to-[#30618C]"></div>
                  
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2.5 bg-[#E8F2FC] rounded-xl group-hover:bg-[#3E7FB0] transition-colors">
                        <Icono size={20} className="text-[#3E7FB0] group-hover:text-white transition-colors" />
                      </div>
                      <h3 className="text-lg font-semibold text-[#123553] group-hover:text-[#3E7FB0] transition-colors flex-1">
                        {servicio.nombre}
                      </h3>
                    </div>
                  
                  <div className="flex items-center justify-center text-xs sm:text-sm text-[#354258] mb-4 mt-auto">
                    <div className="flex items-center gap-1.5">
                      <Clock size={16} className="text-[#3E7FB0]" />
                      <span>{getDuracion(servicio.nombre)} min</span>
                    </div>
                  </div>
                  
                  <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#3E7FB0] text-white text-sm font-medium hover:bg-[#356e97] transition-colors group-hover:scale-[1.02]">
                    <Calendar size={16} />
                    Agendar Cita
                  </button>
                </div>
              </article>
              );
            })}
          </div>
        </div>

        {/* Servicios con restricción */}
        {serviciosConRestriccion.length > 0 && (
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-[#123553] mb-5 flex items-center gap-2">
              <AlertTriangle size={20} className="text-yellow-600" />
              Servicios con Pre-aprobación
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {serviciosConRestriccion.map((servicio) => {
                const Icono = obtenerIcono(servicio.nombre);
                return (
                  <article
                    key={servicio.servicioID}
                    className="bg-white rounded-3xl border-2 border-yellow-200 shadow-md overflow-hidden flex flex-col h-full"
                  >
                    <div className="h-2 bg-gradient-to-r from-yellow-500 to-orange-600"></div>
                    
                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2.5 bg-yellow-50 rounded-xl">
                          <Icono size={20} className="text-yellow-700" />
                        </div>
                        <h3 className="text-lg font-semibold text-[#123553] flex-1">
                          {servicio.nombre}
                        </h3>
                      </div>
                    
                    <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-3 mb-4 flex items-start gap-2 min-h-[5rem]">
                      <AlertTriangle size={18} className="text-yellow-700 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-yellow-800 mb-1">
                          Requiere Pre-aprobación
                        </p>
                        <p className="text-xs text-yellow-800 line-clamp-2">
                          Este servicio requiere contacto directo con la veterinaria para evaluación previa.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-center text-xs sm:text-sm text-[#354258] mt-auto">
                      <div className="flex items-center gap-1.5">
                        <Clock size={16} className="text-[#3E7FB0]" />
                        <span>{getDuracion(servicio.nombre)} min</span>
                      </div>
                    </div>
                  </div>
                </article>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Modal de agendamiento */}
      {servicioSeleccionado && modalAbierto && (
        <ModalAgendarCita
          isOpen={modalAbierto}
          onClose={() => {
            setModalAbierto(false);
            setServicioSeleccionado(null);
          }}
          servicio={{
            servicioID: servicioSeleccionado.servicioID,
            nombre: servicioSeleccionado.nombre,
            estadoID: servicioSeleccionado.estadoID,
            estadoNombre: servicioSeleccionado.estadoNombre,
            descripcion: '',
            requierePreAprobacion: false,
            notaRestriccion: undefined,
            duracionEstimadaMinutos: getDuracion(servicioSeleccionado.nombre),
            precioEstimado: 0
          }}
        />
      )}
    </main>
  );
};

export default CatalogoServicios;
