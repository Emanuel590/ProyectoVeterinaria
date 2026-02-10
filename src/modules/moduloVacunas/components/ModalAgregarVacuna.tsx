import { memo, useState, useEffect } from 'react';
import { X, AlertCircle } from 'lucide-react';
import { vacunasService } from '../services/vacunas.service';
import { useTiposVacunas } from '../hooks/useVacunas';
import { clientesService, type ClienteResponse } from '../../../services/clientes.service';
import { mascotasService, type Mascota } from '../../../services/mascotas.service';
import type { VacunaRequest } from '../types/vacunas';

interface ModalAgregarVacunaProps {
  mascotaID?: string;
  nombreMascota?: string;
  empleadoID?: string; // ID del veterinario que registra
  onSuccess?: () => void;
  modalId?: string; // ID personalizado del modal (default: 'modal-agregar-vacuna')
}

const ModalAgregarVacuna = memo(({ mascotaID, nombreMascota, empleadoID, onSuccess, modalId = 'modal-agregar-vacuna' }: ModalAgregarVacunaProps) => {
  // Hook para obtener tipos de vacunas del backend
  const { tiposVacunas, loading: loadingTipos } = useTiposVacunas();

  const [formData, setFormData] = useState<VacunaRequest>({
    mascotaID: mascotaID || '',
    tipoVacunaID: 0,
    fechaAplicacion: new Date().toISOString().split('T')[0],
    empleadoID: empleadoID || '00000000-0000-0000-0000-000000000000', // ID temporal
    observaciones: '',
    estadoID: 1, // 1 = Activo
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  
  // Estados para el flujo: Cliente -> Mascota
  const [clientes, setClientes] = useState<ClienteResponse[]>([]);
  const [clienteSeleccionado, setClienteSeleccionado] = useState<string>('');
  const [mascotas, setMascotas] = useState<Mascota[]>([]);
  const [mascotasDelCliente, setMascotasDelCliente] = useState<Mascota[]>([]);
  const [loadingClientes, setLoadingClientes] = useState(false);
  const [loadingMascotas, setLoadingMascotas] = useState(false);

  // Cargar clientes al montar el componente (solo si no se proporciona mascotaID)
  useEffect(() => {
    const cargarClientes = async () => {
      if (!mascotaID) {
        try {
          setLoadingClientes(true);
          const clientesData = await clientesService.obtenerClientes();
          setClientes(clientesData);
        } catch (err) {
          console.error('Error al cargar clientes:', err);
          setError('Error al cargar los clientes');
        } finally {
          setLoadingClientes(false);
        }
      }
    };
    cargarClientes();
  }, [mascotaID]);

  // Cargar mascotas cuando se selecciona un cliente
  useEffect(() => {
    const cargarMascotasDelCliente = async () => {
      if (clienteSeleccionado && !mascotaID) {
        try {
          setLoadingMascotas(true);
          const mascotasData = await mascotasService.obtenerMascotasPorUsuario(clienteSeleccionado);
          setMascotasDelCliente(mascotasData);
          // Limpiar mascota seleccionada cuando cambia el cliente
          setFormData(prev => ({ ...prev, mascotaID: '' }));
        } catch (err) {
          console.error('Error al cargar mascotas del cliente:', err);
          setError('Error al cargar las mascotas del cliente');
          setMascotasDelCliente([]);
        } finally {
          setLoadingMascotas(false);
        }
      }
    };
    cargarMascotasDelCliente();
  }, [clienteSeleccionado, mascotaID]);

  // Actualizar empleadoID si se pasa como prop
  useEffect(() => {
    if (empleadoID) {
      setFormData(prev => ({ ...prev, empleadoID }));
    }
  }, [empleadoID]);

  // Actualizar mascotaID si se pasa como prop
  useEffect(() => {
    if (mascotaID) {
      setFormData(prev => ({ ...prev, mascotaID }));
    }
  }, [mascotaID]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await vacunasService.agregar(formData);
      setSuccess(true);
      
      // Resetear formulario
      setFormData({
        mascotaID: mascotaID || '',
        tipoVacunaID: 0,
        fechaAplicacion: new Date().toISOString().split('T')[0],
        empleadoID: empleadoID || '00000000-0000-0000-0000-000000000000',
        observaciones: '',
        estadoID: 1,
      });
      setClienteSeleccionado('');
      setMascotasDelCliente([]);
      
      // Cerrar modal después de 1.5 segundos
      setTimeout(() => {
        const checkbox = document.getElementById(modalId) as HTMLInputElement;
        if (checkbox) checkbox.checked = false;
        if (onSuccess) onSuccess();
        setSuccess(false);
      }, 1500);
    } catch (err: any) {
      const errorMsg = err?.response?.data?.message || 'Error al agregar la vacuna. Por favor, intente nuevamente.';
      setError(errorMsg);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <input type="checkbox" id={modalId} className="modal-toggle" />
      <div className="modal" role="dialog">
        <div className="modal-box max-w-2xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-[#263238]">
              Registrar Vacuna o Desparasitación
            </h3>
            <label htmlFor={modalId} className="cursor-pointer">
              <X className="w-5 h-5" />
            </label>
          </div>

          {error && (
            <div className="alert alert-error mb-4">
              <AlertCircle className="w-5 h-5" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="alert alert-success mb-4">
              <span>¡Vacuna registrada exitosamente!</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {/* Flujo: Primero seleccionar Cliente, luego Mascota */}
              {!mascotaID && (
                <>
                  {/* Selector de Cliente */}
                  <div className="col-span-2">
                    <label className="label">
                      <span className="label-text">1. Seleccionar Dueño *</span>
                    </label>
                    <select
                      className="select select-bordered w-full"
                      value={clienteSeleccionado}
                      onChange={(e) => setClienteSeleccionado(e.target.value)}
                      disabled={loadingClientes}
                      required
                    >
                      <option value="">
                        {loadingClientes ? 'Cargando clientes...' : 'Seleccione un dueño'}
                      </option>
                      {clientes.map((cliente) => (
                        <option key={cliente.userID} value={cliente.userID}>
                          {cliente.nombreCompleto || `${cliente.nombre} ${cliente.primerApellido} ${cliente.segundoApellido}`}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Selector de Mascota (aparece después de seleccionar cliente) */}
                  <div className="col-span-2">
                    <label className="label">
                      <span className="label-text">2. Seleccionar Mascota *</span>
                    </label>
                    <select
                      className="select select-bordered w-full"
                      value={formData.mascotaID}
                      onChange={(e) => setFormData({ ...formData, mascotaID: e.target.value })}
                      disabled={!clienteSeleccionado || loadingMascotas}
                      required
                    >
                      <option value="">
                        {!clienteSeleccionado 
                          ? 'Primero seleccione un dueño' 
                          : loadingMascotas 
                            ? 'Cargando mascotas...' 
                            : 'Seleccione una mascota'}
                      </option>
                      {mascotasDelCliente.map((m) => (
                        <option key={m.mascotaID} value={m.mascotaID}>
                          {m.nombre} - {m.nombreEspecie} ({m.nombreRaza})
                        </option>
                      ))}
                    </select>
                    {clienteSeleccionado && mascotasDelCliente.length === 0 && !loadingMascotas && (
                      <label className="label">
                        <span className="label-text-alt text-warning">
                          Este cliente no tiene mascotas registradas
                        </span>
                      </label>
                    )}
                  </div>
                </>
              )}

              {/* Mostrar nombre de mascota si se pasa como prop */}
              {mascotaID && nombreMascota && (
                <div className="col-span-2">
                  <label className="label">
                    <span className="label-text">Mascota</span>
                  </label>
                  <input
                    type="text"
                    className="input input-bordered w-full"
                    value={nombreMascota}
                    disabled
                  />
                </div>
              )}

              {/* Tipo de vacuna */}
              <div className="col-span-2">
                <label className="label">
                  <span className="label-text">Tipo de Vacuna o Desparasitación *</span>
                </label>
                <select
                  className="select select-bordered w-full"
                  value={formData.tipoVacunaID}
                  onChange={(e) => setFormData({ ...formData, tipoVacunaID: parseInt(e.target.value) })}
                  required
                  disabled={loadingTipos}
                >
                  <option value={0}>
                    {loadingTipos ? 'Cargando tipos...' : 'Seleccione un tipo'}
                  </option>
                  {tiposVacunas.map((tipo) => (
                    <option key={tipo.tipoVacunaID} value={tipo.tipoVacunaID}>
                      {tipo.nombre}
                    </option>
                  ))}
                </select>
              </div>

              {/* Fecha de aplicación */}
              <div>
                <label className="label">
                  <span className="label-text">Fecha de Aplicación *</span>
                </label>
                <input
                  type="date"
                  className="input input-bordered w-full"
                  value={formData.fechaAplicacion}
                  onChange={(e) => setFormData({ ...formData, fechaAplicacion: e.target.value })}
                  max={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              {/* Días para próxima dosis */}
              <div>
                <label className="label">
                  <span className="label-text">Días para próxima dosis</span>
                </label>
                <input
                  type="number"
                  className="input input-bordered w-full"
                  value={30}
                  disabled
                  title="Se calcula automáticamente en 30 días"
                />
              </div>

              {/* Observaciones */}
              <div className="col-span-2">
                <label className="label">
                  <span className="label-text">Observaciones</span>
                </label>
                <textarea
                  className="textarea textarea-bordered w-full"
                  value={formData.observaciones}
                  onChange={(e) => setFormData({ ...formData, observaciones: e.target.value })}
                  placeholder="Observaciones adicionales (opcional)"
                  rows={3}
                />
                <label className="label">
                  <span className="label-text-alt">
                    La próxima aplicación se calculará automáticamente (30 días después)
                  </span>
                </label>
              </div>
            </div>

            <div className="modal-action">
              <button
                type="submit"
                className={`btn btn-primary ${loading ? 'loading' : ''}`}
                disabled={loading || !formData.mascotaID || !formData.tipoVacunaID}
              >
                {loading ? 'Registrando...' : 'Registrar Vacuna'}
              </button>
              <label htmlFor={modalId} className="btn">
                Cancelar
              </label>
            </div>
          </form>
        </div>
      </div>
    </>
  );
});

ModalAgregarVacuna.displayName = 'ModalAgregarVacuna';

export default ModalAgregarVacuna;
