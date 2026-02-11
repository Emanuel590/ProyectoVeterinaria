/**
 * Módulo de Vacunas - Exportaciones
 * 
 * Archivo central para exportar todos los componentes, hooks, servicios y utilidades
 * del módulo de vacunas.
 */

// Componente principal
export { default as Vacunas } from './Vacunas';

// Componentes
export { default as ModalAgregarVacuna } from './components/ModalAgregarVacuna';
export { default as TablaVacunas } from './components/TablaVacunas';
export { default as ModalDetalleVacuna } from './components/ModalDetalleVacuna';
export { default as ModalConfirmarEliminar } from './components/ModalConfirmarEliminar';
export { default as AlertaVacunasVencidas } from './components/AlertaVacunasVencidas';

// Hooks
export {
  useVacunas,
  useVacunasPorMascota,
  useVacunasVencidas,
  useVacunasPorCliente,
} from './hooks/useVacunas';

// Servicios
export { vacunasService } from './services/vacunas.service';

// Tipos
export type {
  VacunaRequest,
  VacunaResponse,
  VacunaPorMascotaResponse,
  VacunaFormData,
  TipoVacuna,
} from './types/vacunas';
export { TIPOS_VACUNAS } from './types/vacunas';

// Utilidades
export {
  getEstadoColor,
  getEstadoTexto,
  tieneVacunasVencidas,
  getVacunasPorVencer,
  agruparPorMascota,
  ordenarPorFecha,
  filtrarPorTipo,
  generarRecomendaciones,
} from './utils/vacunasHelper';

// Rutas
export { default as vacunasRoutes } from './routes/vacunasRoutes';
