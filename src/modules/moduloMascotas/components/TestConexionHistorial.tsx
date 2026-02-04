import { useState } from 'react';
import { useHistorialClinico } from '../hooks/useHistorialClinico';
import type { HistorialClinico } from '../types/mascota';

const TestConexionHistorial = () => {
  const { obtenerPorMascota, crear, actualizar, eliminar, loading, error } = useHistorialClinico();
  const [resultado, setResultado] = useState<string>('');
  const [historiales, setHistoriales] = useState<HistorialClinico[]>([]);

  // IDs de prueba (debes obtener estos de tu base de datos)
  const [mascotaId, setMascotaId] = useState('');
  const [historialId, setHistorialId] = useState('');

  const handleObtenerHistorial = async () => {
    if (!mascotaId) {
      setResultado('❌ Ingresa un MascotaID válido');
      return;
    }
    const data = await obtenerPorMascota(mascotaId);
    setHistoriales(data);
    setResultado(`✅ Se encontraron ${data.length} registros`);
  };

  const handleCrear = async () => {
    const nuevoHistorial: Partial<HistorialClinico> = {
      mascotaId: mascotaId,
      fecha: new Date().toISOString().split('T')[0],
      diagnostico: 'Prueba de conexión',
      peso: 10.5,
      temperatura: 38.5,
      observaciones: 'Registro de prueba creado desde el frontend',
    };

    // TODO: Obtener empleadoID y servicioID reales
    const empleadoID = '00000000-0000-0000-0000-000000000001';
    const servicioID = 1;

    const exito = await crear(nuevoHistorial, empleadoID, servicioID);
    setResultado(exito ? '✅ Registro creado exitosamente' : '❌ Error al crear');
  };

  const handleEliminar = async () => {
    if (!historialId) {
      setResultado('❌ Ingresa un HistorialID válido');
      return;
    }
    const exito = await eliminar(historialId);
    setResultado(exito ? '✅ Registro eliminado' : '❌ Error al eliminar');
  };

  return (
    <div className="card bg-base-100 shadow-xl p-6 max-w-2xl mx-auto mt-8">
      <h2 className="card-title text-2xl mb-4">🔌 Prueba de Conexión - Historial Clínico</h2>
      
      <div className="space-y-4">
        {/* Test GET */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">1️⃣ Obtener Historial por Mascota (GET)</span>
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Ingresa MascotaID (GUID)"
              className="input input-bordered flex-1"
              value={mascotaId}
              onChange={(e) => setMascotaId(e.target.value)}
            />
            <button
              onClick={handleObtenerHistorial}
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Cargando...' : 'Obtener'}
            </button>
          </div>
        </div>

        {/* Test POST */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">2️⃣ Crear Registro (POST)</span>
          </label>
          <button
            onClick={handleCrear}
            className="btn btn-success"
            disabled={loading || !mascotaId}
          >
            {loading ? 'Creando...' : 'Crear Registro de Prueba'}
          </button>
        </div>

        {/* Test DELETE */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">3️⃣ Eliminar Registro (DELETE)</span>
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Ingresa HistorialID (GUID)"
              className="input input-bordered flex-1"
              value={historialId}
              onChange={(e) => setHistorialId(e.target.value)}
            />
            <button
              onClick={handleEliminar}
              className="btn btn-error"
              disabled={loading}
            >
              {loading ? 'Eliminando...' : 'Eliminar'}
            </button>
          </div>
        </div>

        {/* Resultado */}
        {resultado && (
          <div className={`alert ${error ? 'alert-error' : 'alert-success'}`}>
            <span>{resultado}</span>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="alert alert-error">
            <span>❌ {error}</span>
          </div>
        )}

        {/* Datos obtenidos */}
        {historiales.length > 0 && (
          <div className="mt-4">
            <h3 className="font-bold mb-2">📋 Historiales obtenidos:</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Fecha</th>
                    <th>Diagnóstico</th>
                    <th>Peso</th>
                    <th>Temperatura</th>
                  </tr>
                </thead>
                <tbody>
                  {historiales.map((h) => (
                    <tr key={h.id}>
                      <td className="text-xs">{h.id.substring(0, 8)}...</td>
                      <td>{h.fecha}</td>
                      <td>{h.diagnostico}</td>
                      <td>{h.peso} kg</td>
                      <td>{h.temperatura}°C</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <div className="divider"></div>
      
      <div className="alert alert-info">
        <span>
          💡 <strong>Instrucciones:</strong> Obtén IDs reales desde tu base de datos con:
          <code className="ml-2 bg-base-300 p-1 rounded">
            SELECT MascotaID FROM dbo.MascotasTB;
          </code>
        </span>
      </div>
    </div>
  );
};

export default TestConexionHistorial;