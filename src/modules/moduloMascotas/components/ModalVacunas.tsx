import { memo } from "react";
import ModalAgregarVacuna from "../../moduloVacunas/components/ModalAgregarVacuna";

interface ModalVacunasProps {
  onSuccess?: () => void;
  mascotaID?: string;
  nombreMascota?: string;
}

const ModalVacunas = memo(({ onSuccess, mascotaID, nombreMascota }: ModalVacunasProps) => {
  // Este componente reutiliza el ModalAgregarVacuna con un modalId personalizado
  // para que funcione con el BtnAgregar que usa "modal-vacunas"
  return (
    <ModalAgregarVacuna 
      modalId="modal-vacunas"
      onSuccess={onSuccess}
      mascotaID={mascotaID}
      nombreMascota={nombreMascota}
      // empleadoID debe venir del contexto de autenticación
      // Por ahora lo dejamos opcional y se maneja en el modal
    />
  );
});

ModalVacunas.displayName = "ModalVacunas";

export default ModalVacunas;
