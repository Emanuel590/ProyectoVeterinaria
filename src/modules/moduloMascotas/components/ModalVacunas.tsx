import { memo } from "react";
import ModalAgregarVacuna from "../../moduloVacunas/components/ModalAgregarVacuna";

interface ModalVacunasProps {
  onSuccess?: () => void;
}

const ModalVacunas = memo(({ onSuccess }: ModalVacunasProps) => {
  // Este componente reutiliza el ModalAgregarVacuna con un modalId personalizado
  // para que funcione con el BtnAgregar que usa "modal-vacunas"
  return (
    <ModalAgregarVacuna 
      modalId="modal-vacunas"
      onSuccess={onSuccess}
      // empleadoID debe venir del contexto de autenticación
      // Por ahora lo dejamos opcional y se maneja en el modal
    />
  );
});

ModalVacunas.displayName = "ModalVacunas";

export default ModalVacunas;
