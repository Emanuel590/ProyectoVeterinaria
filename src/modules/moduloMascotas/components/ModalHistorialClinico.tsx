import { useState, useEffect } from "react";
import { FileText, Calendar, Activity, Thermometer, Weight, Stethoscope, Syringe } from "lucide-react";
import { toast } from "react-toastify";
import { useHistorialClinico } from "../hooks/useHistorialClinico";
import { serviciosService, type Servicio } from "../services/servicios.service";
import { vacunasService } from "../../moduloVacunas/services/vacunas.service";
import type { TipoVacunaResponse, VacunaRequest } from "../../moduloVacunas/types/vacunas";
import Modal from "../../../global/components/Modal";
import { FormField, SelectField, TextAreaField } from "../../../global/components/FormFields";

interface Props {
  mascotaId: string;
  mascotaNombre: string;
  onGuardado: () => void;
  isOpen: boolean;
  onClose: () => void;
}

const ModalHistorialClinico = ({ mascotaId, mascotaNombre, onGuardado, isOpen, onClose }: Props) => {
  const { crear, loading } = useHistorialClinico();
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [loadingServicios, setLoadingServicios] = useState(true);
  const [tiposVacunas, setTiposVacunas] = useState<TipoVacunaResponse[]>([]);
  const [loadingTiposVacunas, setLoadingTiposVacunas] = useState(false);
  
  const [formData, setFormData] = useState({
    servicioID: "",
    fecha: new Date().toISOString().split('T')[0],
    diagnostico: "", // Este campo se mapeará a "Observaciones" en BD
    peso: "",
    temperatura: "",
    // Campos para vacunación
    tipoVacunaID: "",
    fechaAplicacionVacuna: new Date().toISOString().split('T')[0],
    diasParaProximaDosis: "30",
    observacionesVacuna: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  
  // Detectar si el servicio seleccionado es Vacunación
  const esServicioVacunacion = formData.servicioID === "9";

  // Cargar servicios al montar el componente
  useEffect(() => {
    const cargarServicios = async () => {
      try {
        setLoadingServicios(true);
        const data = await serviciosService.obtenerActivos();
        setServicios(data);
      } catch (error) {
        console.error('Error al cargar servicios:', error);
        toast.error('Error al cargar los servicios');
      } finally {
        setLoadingServicios(false);
      }
    };
    
    cargarServicios();
  }, []);

  // Cargar tipos de vacunas cuando se selecciona el servicio de vacunación
  useEffect(() => {
    const cargarTiposVacunas = async () => {
      if (esServicioVacunacion) {
        try {
          setLoadingTiposVacunas(true);
          const data = await vacunasService.obtenerTiposVacunas();
          setTiposVacunas(data);
        } catch (error) {
          console.error('Error al cargar tipos de vacunas:', error);
          toast.error('Error al cargar los tipos de vacunas');
        } finally {
          setLoadingTiposVacunas(false);
        }
      }
    };
    
    cargarTiposVacunas();
  }, [esServicioVacunacion]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.servicioID) {
      newErrors.servicioID = "El servicio es obligatorio";
    }
    
    if (!formData.fecha) {
      newErrors.fecha = "La fecha es obligatoria";
    }
    
    if (!formData.diagnostico.trim()) {
      newErrors.diagnostico = "El diagnóstico/tratamiento es obligatorio";
    }
    
    if (formData.peso && parseFloat(formData.peso) <= 0) {
      newErrors.peso = "El peso debe ser mayor a 0";
    }
    
    if (formData.temperatura && (parseFloat(formData.temperatura) < 35 || parseFloat(formData.temperatura) > 45)) {
      newErrors.temperatura = "Temperatura fuera del rango válido (35-45°C)";
    }
    
    // Validaciones adicionales para vacunación
    if (esServicioVacunacion) {
      if (!formData.tipoVacunaID) {
        newErrors.tipoVacunaID = "El tipo de vacuna es obligatorio";
      }
      if (!formData.fechaAplicacionVacuna) {
        newErrors.fechaAplicacionVacuna = "La fecha de aplicación de la vacuna es obligatoria";
      }
      if (!formData.diasParaProximaDosis || parseInt(formData.diasParaProximaDosis) < 1) {
        newErrors.diasParaProximaDosis = "Debe especificar los días para la próxima dosis (mínimo 1)";
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error("Por favor corrija los errores en el formulario");
      return;
    }

    // ID del empleado (en el futuro vendrá del contexto de autenticación)
    const empleadoID = "550E8400-E29B-41D4-A716-446655440000";

    // Preparar datos para el hook (usa el formato esperado por historialMapper)
    const historialData = {
      mascotaId: mascotaId,
      fecha: formData.fecha,
      peso: formData.peso ? parseFloat(formData.peso) : undefined,
      temperatura: formData.temperatura ? parseFloat(formData.temperatura) : undefined,
      observaciones: formData.diagnostico, // Mapeamos diagnóstico a observaciones
    };

    console.log('Enviando historial:', historialData);

    const exito = await crear(historialData, empleadoID, parseInt(formData.servicioID));

    if (exito) {
      // Si es vacunación, también crear el registro de vacuna
      if (esServicioVacunacion) {
        try {
          const vacunaData: VacunaRequest = {
            mascotaID: mascotaId,
            tipoVacunaID: parseInt(formData.tipoVacunaID),
            fechaAplicacion: formData.fechaAplicacionVacuna,
            diasParaProximaAplicacion: parseInt(formData.diasParaProximaDosis),
            empleadoID: empleadoID,
            observaciones: formData.observacionesVacuna || undefined,
            estadoID: 1, // Activo
          };
          
          console.log('Registrando vacuna:', vacunaData);
          await vacunasService.agregar(vacunaData);
          toast.success('Historial clínico y vacuna registrados exitosamente');
        } catch (error) {
          console.error('Error al registrar vacuna:', error);
          toast.warning('Historial registrado pero hubo un error al registrar la vacuna');
        }
      }
      
      // Resetear formulario
      setFormData({
        servicioID: "",
        fecha: new Date().toISOString().split('T')[0],
        diagnostico: "",
        peso: "",
        temperatura: "",
        tipoVacunaID: "",
        fechaAplicacionVacuna: new Date().toISOString().split('T')[0],
        diasParaProximaDosis: "30",
        observacionesVacuna: "",
      });
      setErrors({});
      
      onGuardado();
      onClose();
    }
  };

  const handleClose = () => {
    setFormData({
      servicioID: "",
      fecha: new Date().toISOString().split('T')[0],
      diagnostico: "",
      peso: "",
      temperatura: "",
      tipoVacunaID: "",
      fechaAplicacionVacuna: new Date().toISOString().split('T')[0],
      diasParaProximaDosis: "30",
      observacionesVacuna: "",
    });
    setErrors({});
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={`Registrar Historial Clínico - ${mascotaNombre}`}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Sección: Información General */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Información General</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SelectField
              label="Servicio"
              required
              value={formData.servicioID}
              onChange={(e) => {
                setFormData({ ...formData, servicioID: e.target.value });
                if (errors.servicioID) setErrors({ ...errors, servicioID: "" });
              }}
              error={errors.servicioID}
              disabled={loadingServicios}
              options={[
                { value: "", label: loadingServicios ? "Cargando servicios..." : "Seleccionar servicio" },
                ...servicios.map(s => ({ value: s.servicioID.toString(), label: s.nombre }))
              ]}
            />

            <FormField
              label="Fecha de Consulta"
              type="date"
              required
              value={formData.fecha}
              onChange={(e) => {
                setFormData({ ...formData, fecha: e.target.value });
                if (errors.fecha) setErrors({ ...errors, fecha: "" });
              }}
              error={errors.fecha}
            />
          </div>
        </div>

        {/* Sección: Diagnóstico/Tratamiento */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-4">
            <Stethoscope className="w-5 h-5 text-green-600" />
            <h3 className="font-semibold text-gray-900">Diagnóstico y Tratamiento</h3>
          </div>
          
          <TextAreaField
            label="Diagnóstico / Tratamiento Aplicado"
            required
            rows={6}
            value={formData.diagnostico}
            onChange={(e) => {
              setFormData({ ...formData, diagnostico: e.target.value });
              if (errors.diagnostico) setErrors({ ...errors, diagnostico: "" });
            }}
            error={errors.diagnostico}
            placeholder="Describa el diagnóstico realizado y/o el tratamiento aplicado a la mascota..."
            helperText="Este campo es obligatorio. Proporcione información detallada sobre la consulta."
          />
        </div>

        {/* Sección: Información de Vacunación (solo si el servicio es Vacunación) */}
        {esServicioVacunacion && (
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 animate-in fade-in duration-300">
            <div className="flex items-center gap-2 mb-4">
              <Syringe className="w-5 h-5 text-orange-600" />
              <h3 className="font-semibold text-gray-900">Información de Vacunación</h3>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SelectField
                  label="Tipo de Vacuna"
                  required
                  value={formData.tipoVacunaID}
                  onChange={(e) => {
                    setFormData({ ...formData, tipoVacunaID: e.target.value });
                    if (errors.tipoVacunaID) setErrors({ ...errors, tipoVacunaID: "" });
                  }}
                  error={errors.tipoVacunaID}
                  disabled={loadingTiposVacunas}
                  options={[
                    { value: "", label: loadingTiposVacunas ? "Cargando tipos de vacunas..." : "Seleccionar tipo de vacuna" },
                    ...tiposVacunas.map(tv => ({ value: tv.tipoVacunaID.toString(), label: tv.nombre }))
                  ]}
                />
                
                <FormField
                  label="Fecha de Aplicación"
                  type="date"
                  required
                  value={formData.fechaAplicacionVacuna}
                  onChange={(e) => {
                    setFormData({ ...formData, fechaAplicacionVacuna: e.target.value });
                    if (errors.fechaAplicacionVacuna) setErrors({ ...errors, fechaAplicacionVacuna: "" });
                  }}
                  error={errors.fechaAplicacionVacuna}
                  helperText="Fecha en que se aplicó la vacuna"
                />
              </div>

              <FormField
                label="Días para Próxima Dosis"
                type="number"
                required
                min="1"
                max="365"
                value={formData.diasParaProximaDosis}
                onChange={(e) => {
                  setFormData({ ...formData, diasParaProximaDosis: e.target.value });
                  if (errors.diasParaProximaDosis) setErrors({ ...errors, diasParaProximaDosis: "" });
                }}
                error={errors.diasParaProximaDosis}
                placeholder="30"
                helperText="Número de días hasta la próxima aplicación (por defecto 30 días)"
              />

              <TextAreaField
                label="Observaciones de la Vacuna (Opcional)"
                rows={3}
                value={formData.observacionesVacuna}
                onChange={(e) => {
                  setFormData({ ...formData, observacionesVacuna: e.target.value });
                }}
                placeholder="Ej: Lote, reacciones adversas, próxima dosis recomendada..."
                helperText="Información adicional específica sobre la vacuna aplicada."
              />
            </div>
          </div>
        )}

        {/* Sección: Datos Clínicos */}
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-purple-600" />
            <h3 className="font-semibold text-gray-900">Datos Clínicos (Opcional)</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <div className="absolute left-3 top-9 text-gray-500">
                <Weight className="w-4 h-4" />
              </div>
              <FormField
                label="Peso"
                type="number"
                step="0.01"
                min="0"
                className="pl-9"
                value={formData.peso}
                onChange={(e) => {
                  setFormData({ ...formData, peso: e.target.value });
                  if (errors.peso) setErrors({ ...errors, peso: "" });
                }}
                error={errors.peso}
                placeholder="Ej: 25.5"
                helperText="Peso en kilogramos (kg)"
              />
            </div>

            <div className="relative">
              <div className="absolute left-3 top-9 text-gray-500">
                <Thermometer className="w-4 h-4" />
              </div>
              <FormField
                label="Temperatura"
                type="number"
                step="0.1"
                min="35"
                max="45"
                className="pl-9"
                value={formData.temperatura}
                onChange={(e) => {
                  setFormData({ ...formData, temperatura: e.target.value });
                  if (errors.temperatura) setErrors({ ...errors, temperatura: "" });
                }}
                error={errors.temperatura}
                placeholder="Ej: 38.5"
                helperText="Temperatura en grados Celsius (°C)"
              />
            </div>
          </div>
        </div>

        {/* Botones de Acción */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <button
            type="button"
            onClick={handleClose}
            className="px-6 py-2.5 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition-colors"
            disabled={loading}
          >
            Cancelar
          </button>
          <button 
            type="submit" 
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            disabled={loading}
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Guardando...
              </>
            ) : (
              <>
                <FileText className="w-4 h-4" />
                Guardar Historial
              </>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ModalHistorialClinico;