import type { FacturasResponse } from "../types/tableFacInfo";

type Props = {
  idModal: string;
  factura: FacturasResponse | null;
};

const ModalFacturaDetalle = ({ idModal, factura }: Props) => {
  return (
    <div>
      <input type="checkbox" id={idModal} className="modal-toggle" />

      <div className="modal" role="dialog">
        <div className="modal-box max-w-lg">
          <div className="text-center mb-6">
            <h2 className="font-bold text-2xl text-blue-600">Detalle de Factura</h2>
          </div>

          {!factura ? (
            <div className="alert alert-warning">
              <span>No hay factura seleccionada.</span>
            </div>
          ) : (
            <div className="bg-gray-50 p-4 rounded-lg shadow space-y-3">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Cliente</span>
                <span className="text-sm">{factura.usuario}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-sm font-medium">Fecha</span>
                <span className="text-sm">
                  {new Date(factura.fecha).toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-sm font-medium">Monto</span>
                <span className="text-sm">{factura.monto}</span>
              </div>

              <div>
                <div className="text-sm font-medium">Detalle</div>
                <div className="text-sm break-words">{factura.detalle}</div>
              </div>

              <div className="flex justify-between">
                <span className="text-sm font-medium">Estado</span>
                <span className="text-sm">{factura.estado ?? "N/A"}</span>
              </div>

              <div className="text-xs opacity-70">FacturaID: {factura.facturaID}</div>
            </div>
          )}

          <div className="modal-action">
            <label htmlFor={idModal} className="btn">
              Cerrar
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalFacturaDetalle;
