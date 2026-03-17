import { memo, useState, useMemo } from "react";
import { X } from "lucide-react";
import { useFetch } from "../../../global/hooks/useFetch";
import type { ClienteResponse } from "../../moduloClientes/types/clientesinfo";
import { useMascotas } from "../hooks/useMascotas";
import ComboBox from "../../../global/components/ComboBox";

const ModalRegistrarMascota = memo(() => {
  const { data: clientes } = useFetch<ClienteResponse[]>('Clientes');
  const { mascotas } = useMascotas(false);
  
  const [especie, setEspecie] = useState("");
  const [raza, setRaza] = useState("");
  const [clienteId, setClienteId] = useState("");
  
  // Filtrar solo clientes activos
  const clientesActivos = (clientes ?? []).filter(c => c.estado === "Activo");

  // Obtener especies únicas de mascotas existentes
  const especiesDisponibles = useMemo(() => {
    const especies = new Set(mascotas.map(m => m.especie));
    return Array.from(especies).sort();
  }, [mascotas]);

  // Obtener razas únicas de mascotas existentes
  const razasDisponibles = useMemo(() => {
    const razas = new Set(mascotas.map(m => m.raza));
    return Array.from(razas).sort();
  }, [mascotas]);

  return (
  <>
    <input
      type="checkbox"
      id="modal-registrar-mascota"
      className="modal-toggle"
    />
    <div className="modal" role="dialog">
      <div className="modal-box max-w-2xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-[#263238]">
            Registrar Nueva Mascota
          </h3>
          <label htmlFor="modal-registrar-mascota" className="cursor-pointer">
            <X className="w-5 h-5" />
          </label>
        </div>
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">
                <span className="label-text">Nombre de la Mascota</span>
              </label>
              <input
                type="text"
                className="input input-bordered w-full"
                placeholder="Ej: Max"
              />
            </div>
            <ComboBox
              value={especie}
              onChange={setEspecie}
              options={especiesDisponibles}
              placeholder="Seleccionar o escribir especie..."
              label="Especie"
            />
            <ComboBox
              value={raza}
              onChange={setRaza}
              options={razasDisponibles}
              placeholder="Seleccionar o escribir raza..."
              label="Raza"
            />
            <div>
              <label className="label">
                <span className="label-text">Edad (años)</span>
              </label>
              <input
                type="number"
                className="input input-bordered w-full"
                placeholder="3"
              />
            </div>
            <div className="col-span-2">
              <ComboBox
                value={clientesActivos.find(c => c.userID === clienteId)?.nombre || ""}
                onChange={(nombreCompleto) => {
                  const cliente = clientesActivos.find(c => c.nombre === nombreCompleto);
                  setClienteId(cliente?.userID || "");
                }}
                options={clientesActivos.map(c => c.nombre)}
                placeholder="Seleccionar o buscar cliente..."
                label="Cliente (Dueño)"
                allowCustom={false}
              />
            </div>
          </div>
          <div className="modal-action">
            <button type="button" className="btn btn-primary">
              Guardar
            </button>
            <label htmlFor="modal-registrar-mascota" className="btn">
              Cancelar
            </label>
          </div>
        </form>
      </div>
    </div>
  </>
)});

ModalRegistrarMascota.displayName = "ModalRegistrarMascota";

export default ModalRegistrarMascota;
