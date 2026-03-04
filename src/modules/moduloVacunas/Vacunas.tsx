import { memo, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Syringe, AlertCircle, Search } from 'lucide-react';
import Header from '../../layouts/dashBoardLayout/Header/Header';
import BtnAgregar from '../../global/components/BTN/BtnAgregar';
import TablaVacunas from './components/TablaVacunas';
import ModalAgregarVacuna from './components/ModalAgregarVacuna';
import ModalDetalleVacuna from './components/ModalDetalleVacuna';
import ModalConfirmarEliminar from './components/ModalConfirmarEliminar';
import { useVacunas, useVacunasVencidas } from './hooks/useVacunas';
import { vacunasService } from './services/vacunas.service';
import type { VacunaResponse } from './types/vacunas';

const Vacunas = memo(() => {
  const [filtro, setFiltro] = useState<'todas' | 'vigentes' | 'vencidas'>('todas');
  const [busqueda, setBusqueda] = useState('');
  const [vacunaSeleccionada, setVacunaSeleccionada] = useState<VacunaResponse | null>(null);
  const [vacunaParaEliminar, setVacunaParaEliminar] = useState<string | null>(null);

  const { vacunas, loading, refetch } = useVacunas();
  const { vacunas: vacunasVencidas } = useVacunasVencidas();

  // Filtrar vacunas según el filtro y búsqueda
  const vacunasFiltradas = vacunas.filter((vacuna) => {
    // Filtro por estado
    if (filtro === 'vigentes' && vacuna.estaVencida) return false;
    if (filtro === 'vencidas' && !vacuna.estaVencida) return false;

    // Filtro por búsqueda
    if (busqueda) {
      const searchLower = busqueda.toLowerCase();
      return (
        vacuna.tipoVacunaNombre?.toLowerCase().includes(searchLower) ||
        vacuna.nombreMascota?.toLowerCase().includes(searchLower)
      );
    }

    return true;
  });

  // Estadísticas
  const totalVacunas = vacunas.length;
  const totalVencidas = vacunasVencidas.length;
  const totalVigentes = vacunas.filter((v) => !v.estaVencida).length;

  // Handlers
  const handleVerDetalle = useCallback((vacuna: VacunaResponse) => {
    setVacunaSeleccionada(vacuna);
  }, []);

  const handleCerrarDetalle = useCallback(() => {
    setVacunaSeleccionada(null);
  }, []);

  const handleEliminar = useCallback((vacunaID: string) => {
    setVacunaParaEliminar(vacunaID);
  }, []);

  const handleConfirmarEliminar = useCallback(async () => {
    if (!vacunaParaEliminar) return;

    const success = await vacunasService.eliminar(vacunaParaEliminar);
    if (success) {
      refetch();
      setVacunaParaEliminar(null);
    } else {
      alert('Error al eliminar la vacuna');
    }
  }, [vacunaParaEliminar, refetch]);

  const handleCancelarEliminar = useCallback(() => {
    setVacunaParaEliminar(null);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Vacunas" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto px-4 py-8"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-[#263238]">Gestión de Vacunas</h1>
            <p className="text-gray-600 mt-1">
              Registro y seguimiento de vacunas y desparasitaciones
            </p>
          </div>
          <BtnAgregar
            icon={<Syringe />}
            title="Agregar Vacuna"
            modalName="modal-agregar-vacuna"
          />
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total de Vacunas</p>
                <p className="text-3xl font-bold text-[#263238]">{totalVacunas}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <Syringe className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Vigentes</p>
                <p className="text-3xl font-bold text-green-600">{totalVigentes}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <Syringe className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Vencidas</p>
                <p className="text-3xl font-bold text-red-600">{totalVencidas}</p>
              </div>
              <div className="bg-red-100 p-3 rounded-full">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filtros y búsqueda */}
        <div className="bg-white p-4 rounded-lg shadow-md mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Filtros */}
            <div className="flex gap-2">
              <button
                className={`btn btn-sm ${filtro === 'todas' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setFiltro('todas')}
              >
                Todas
              </button>
              <button
                className={`btn btn-sm ${filtro === 'vigentes' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setFiltro('vigentes')}
              >
                Vigentes
              </button>
              <button
                className={`btn btn-sm ${filtro === 'vencidas' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setFiltro('vencidas')}
              >
                Vencidas
              </button>
            </div>

            {/* Búsqueda */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Buscar por tipo de vacuna o mascota..."
                  className="input input-bordered w-full pl-10"
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Tabla de vacunas */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-[#263238] mb-4">
            Historial de Prevención
            {filtro !== 'todas' && (
              <span className="text-sm font-normal text-gray-500 ml-2">
                ({filtro})
              </span>
            )}
          </h2>

          <TablaVacunas
            vacunas={vacunasFiltradas}
            loading={loading}
            onEliminar={handleEliminar}
            onVerDetalle={handleVerDetalle}
            mostrarMascota={true}
          />

          {vacunasFiltradas.length === 0 && !loading && (
            <div className="text-center py-8 text-gray-500">
              <p>No se encontraron vacunas con los filtros seleccionados</p>
            </div>
          )}
        </div>
      </motion.div>

      {/* Modales */}
      <ModalAgregarVacuna onSuccess={refetch} />
      <ModalDetalleVacuna vacuna={vacunaSeleccionada} onClose={handleCerrarDetalle} />
      <ModalConfirmarEliminar
        vacunaID={vacunaParaEliminar}
        nombreVacuna={
          vacunas.find((v) => v.vacunaMascotaID === vacunaParaEliminar)?.tipoVacunaNombre
        }
        onConfirm={handleConfirmarEliminar}
        onCancel={handleCancelarEliminar}
      />
    </div>
  );
});

Vacunas.displayName = 'Vacunas';

export default Vacunas;
