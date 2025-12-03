import { Calendar, DateLocalizer } from "react-big-calendar";
import { useState } from "react";
import type { CitaEmpleado } from "../types/empleado";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "../../../global/styles/react-big-calendar.css";
import { X, Clock } from "lucide-react";

type Props = {
  citas: CitaEmpleado[];
  localizer: DateLocalizer;
};

const mensajesEspanol = {
  allDay: "Todo el día",
  previous: "Anterior",
  next: "Siguiente",
  today: "Hoy",
  month: "Mes",
  week: "Semana",
  day: "Día",
  agenda: "Agenda",
  date: "Fecha",
  time: "Hora",
  event: "Evento",
  noEventsInRange: "No hay eventos en este rango",
  showMore: (total: number) => `+ Ver más (${total})`,
};

function CalendarioEmpleado({ citas, localizer }: Props) {
  // Log para depuración (temporal)
  if (Array.isArray(citas)) {
    console.log(
      "CalendarioEmpleado - Citas recibidas:",
      citas.map((cita) => ({
        id: cita.id,
        titulo: cita.titulo,
        inicio: cita.inicio,
        dia: new Date(cita.inicio).toLocaleDateString("es-ES"),
        tipo: cita.tipo,
      }))
    );
  }
  const [diaSeleccionado, setDiaSeleccionado] = useState<Date | null>(null);
  const [mostrarModal, setMostrarModal] = useState(false);

  // Convertir citas a formato compatible con Calendar
  const eventos = citas.map((cita) => ({
    title: cita.titulo,
    start: cita.inicio,
    end: cita.fin,
    resource: cita,
  }));

  // Personalizar estilo de eventos según tipo
  const eventStyleGetter = (event: any) => {
    const esTurno = event.resource.tipo === "Turno";

    const style = {
      backgroundColor: esTurno ? "rgba(147, 51, 234, 0.15)" : "#3b82f6",
      borderLeft: esTurno ? "4px solid #9333ea" : "4px solid #1e40af",
      color: esTurno ? "#6b21a8" : "#ffffff",
      border: esTurno ? "1px dashed #9333ea" : "1px solid #2563eb",
      borderRadius: "6px",
      padding: "4px 8px",
      fontSize: "0.75rem",
      fontWeight: esTurno ? "500" : "600",
      opacity: esTurno ? 0.9 : 1,
      display: "block",
    };

    return { style };
  };

  const handleSelectSlot = (slotInfo: {
    start: Date;
    end: Date;
    action: string;
  }) => {
    if (slotInfo.action === "click" || slotInfo.action === "select") {
      // Normalizar fechas a medianoche para comparación exacta
      const fechaSlot = new Date(slotInfo.start);
      fechaSlot.setHours(0, 0, 0, 0);

      const citasDelDia = citas.filter((cita) => {
        const fechaCita = new Date(cita.inicio);
        fechaCita.setHours(0, 0, 0, 0);
        return fechaCita.getTime() === fechaSlot.getTime();
      });

      if (citasDelDia.length > 0) {
        // Guardar fecha normalizada
        const fechaNormalizada = new Date(slotInfo.start);
        fechaNormalizada.setHours(0, 0, 0, 0);
        setDiaSeleccionado(fechaNormalizada);
        setMostrarModal(true);
      }
    }
  };

  const citasDelDiaSeleccionado = diaSeleccionado
    ? citas
        .filter((cita) => {
          const fechaCita = new Date(cita.inicio);
          fechaCita.setHours(0, 0, 0, 0);
          const fechaComparar = new Date(diaSeleccionado);
          fechaComparar.setHours(0, 0, 0, 0);

          // Log de depuración
          console.log("Comparando:", {
            cita: cita.titulo,
            fechaCita: fechaCita.toLocaleDateString("es-ES"),
            fechaSeleccionada: fechaComparar.toLocaleDateString("es-ES"),
            coincide: fechaCita.getTime() === fechaComparar.getTime(),
          });

          return fechaCita.getTime() === fechaComparar.getTime();
        })
        .sort((a, b) => a.inicio.getTime() - b.inicio.getTime())
    : [];

  return (
    <>
      <div className="h-[600px] overflow-hidden rounded-xl border border-gray-200 shadow-sm bg-white">
        <Calendar
          localizer={localizer}
          events={eventos}
          startAccessor="start"
          endAccessor="end"
          style={{ height: "100%", padding: "1rem" }}
          views={["month", "week", "day", "agenda"]}
          messages={mensajesEspanol}
          selectable
          onSelectSlot={handleSelectSlot}
          eventPropGetter={eventStyleGetter}
          popup
        />
      </div>

      {/* Modal con lista de citas del día */}
      {mostrarModal && diaSeleccionado && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center p-4 border-b sticky top-0 bg-white z-10">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Eventos del{" "}
                  {diaSeleccionado.toLocaleDateString("es-ES", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </h3>
                <p className="text-sm text-gray-500">
                  {citasDelDiaSeleccionado.length} evento(s)
                </p>
              </div>
              <button
                onClick={() => setMostrarModal(false)}
                aria-label="Cerrar"
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-3">
              {citasDelDiaSeleccionado.map((cita) => {
                const inicio = new Date(cita.inicio);
                const fin = new Date(cita.fin);
                const esCita = cita.tipo === "Cita";
                const esTurno = cita.tipo === "Turno";

                return (
                  <div
                    key={cita.id}
                    className={`border-l-4 rounded-lg p-3 hover:shadow-md transition-shadow ${
                      esCita
                        ? "bg-blue-50 border-l-blue-600 border-t border-r border-b border-blue-200"
                        : "bg-purple-50 border-l-purple-600 border-t border-r border-b border-purple-200"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {esTurno && (
                          <Clock className="w-4 h-4 text-purple-600" />
                        )}
                        <h4 className="font-semibold text-gray-900">
                          {cita.titulo}
                        </h4>
                      </div>
                      <span
                        className={`text-xs px-2 py-1 rounded-full font-medium flex-shrink-0 ${
                          esCita
                            ? "bg-blue-100 text-blue-700"
                            : "bg-purple-100 text-purple-700"
                        }`}
                      >
                        {cita.tipo}
                      </span>
                    </div>

                    {esCita && (cita.cliente || cita.mascota) && (
                      <div className="mb-2 text-sm text-gray-600">
                        {cita.cliente && (
                          <p>
                            <span className="font-medium">Cliente:</span>{" "}
                            {cita.cliente}
                          </p>
                        )}
                        {cita.mascota && (
                          <p>
                            <span className="font-medium">Mascota:</span>{" "}
                            {cita.mascota}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="flex items-center gap-2 text-sm">
                      <span className="font-medium text-gray-700">
                        {inicio.toLocaleTimeString("es-ES", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                      <span className="text-gray-400">-</span>
                      <span className="font-medium text-gray-700">
                        {fin.toLocaleTimeString("es-ES", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                      <span className="text-gray-400 text-xs ml-auto">
                        (
                        {Math.round(
                          (fin.getTime() - inicio.getTime()) / (1000 * 60)
                        )}{" "}
                        min)
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-4 border-t bg-gray-50 sticky bottom-0">
              <button
                onClick={() => setMostrarModal(false)}
                aria-label="Cerrar listado de eventos"
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default CalendarioEmpleado;
