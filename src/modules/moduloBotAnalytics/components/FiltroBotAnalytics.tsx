import { Search, X, CalendarDays, Calendar } from "lucide-react";
import type {
  FiltrosBotAnalytics,
  FiltroRespondida,
  ModoFecha,
} from "../hooks/useFiltroBotAnalytics";

// ── Constantes ──────────────────────────────────────────────────────────────

const ANIO_INICIO = 2024;
const ANIO_ACTUAL = new Date().getFullYear();

const ANIOS = Array.from(
  { length: ANIO_ACTUAL - ANIO_INICIO + 1 },
  (_, i) => ANIO_INICIO + i,
);

const MESES = [
  { value: "01", label: "Enero" },
  { value: "02", label: "Febrero" },
  { value: "03", label: "Marzo" },
  { value: "04", label: "Abril" },
  { value: "05", label: "Mayo" },
  { value: "06", label: "Junio" },
  { value: "07", label: "Julio" },
  { value: "08", label: "Agosto" },
  { value: "09", label: "Septiembre" },
  { value: "10", label: "Octubre" },
  { value: "11", label: "Noviembre" },
  { value: "12", label: "Diciembre" },
];

const OPCIONES_RESPONDIDA: { value: FiltroRespondida; label: string }[] = [
  { value: "todas", label: "Todas" },
  { value: "si", label: "Respondidas" },
  { value: "no", label: "Sin respuesta" },
];

const MODOS_FECHA: {
  value: ModoFecha;
  label: string;
  icon: typeof Calendar;
}[] = [
  { value: "mes", label: "Mes", icon: Calendar },
  { value: "rango", label: "Rango", icon: CalendarDays },
];

// ── Estilos compartidos ──────────────────────────────────────────────────────

const INPUT_CLASS =
  "w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white " +
  "focus:outline-none focus:ring-2 focus:ring-[#3E7FB0] focus:border-transparent";

const LABEL_CLASS = "block text-xs font-semibold text-[#4C5A6D] mb-1.5";

// ── Tipos ──────────────────────────────────────────────────────────────────

interface Props {
  filtros: FiltrosBotAnalytics;
  onActualizar: <K extends keyof FiltrosBotAnalytics>(
    campo: K,
    valor: FiltrosBotAnalytics[K],
  ) => void;
  onLimpiar: () => void;
  hayFiltrosActivos: boolean;
}

// ── Helpers ────────────────────────────────────────────────────────────────

const parsearMes = (mes: string): { anio: string; num: string } => {
  if (!mes) return { anio: "", num: "" };
  const [anio, num] = mes.split("-");
  return { anio: anio ?? "", num: num ?? "" };
};

// ── Componente ─────────────────────────────────────────────────────────────

const FiltroBotAnalytics = ({
  filtros,
  onActualizar,
  onLimpiar,
  hayFiltrosActivos,
}: Props) => {
  const { anio: anioSel, num: mesSel } = parsearMes(filtros.mes);

  const handleAnioChange = (nuevoAnio: string) => {
    onActualizar("mes", nuevoAnio && mesSel ? `${nuevoAnio}-${mesSel}` : "");
  };

  const handleMesChange = (nuevoMes: string) => {
    const anio = anioSel || String(ANIO_ACTUAL);
    onActualizar("mes", nuevoMes ? `${anio}-${nuevoMes}` : "");
  };

  return (
    <div className="bg-white border border-[#D5E2F5] rounded-xl p-4 mb-5 shadow-sm">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-end">
        {/* Búsqueda por palabra clave */}
        <div>
          <label htmlFor="filtro-keyword" className={LABEL_CLASS}>
            Palabra clave
          </label>
          <div className="relative">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7B9BB5] pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="filtro-keyword"
              type="text"
              placeholder="Buscar en preguntas..."
              value={filtros.palabraClave}
              onChange={(e) => onActualizar("palabraClave", e.target.value)}
              aria-label="Buscar por palabra clave"
              className={`${INPUT_CLASS} pl-9`}
            />
          </div>
        </div>

        {/* Filtro por respuesta */}
        <div>
          <span className={LABEL_CLASS}>Respuesta</span>
          <div
            className="flex gap-1"
            role="group"
            aria-label="Filtrar por estado de respuesta"
          >
            {OPCIONES_RESPONDIDA.map((op) => (
              <button
                key={op.value}
                type="button"
                onClick={() => onActualizar("respondida", op.value)}
                className={`flex-1 py-2 text-xs font-medium rounded-lg transition-colors ${
                  filtros.respondida === op.value
                    ? "bg-[#30618C] text-white shadow-sm"
                    : "bg-gray-100 text-[#4C5A6D] hover:bg-[#E3EFFB]"
                }`}
              >
                {op.label}
              </button>
            ))}
          </div>
        </div>

        {/* Modo de fecha */}
        <div className="sm:col-span-2 xl:col-span-2">
          <div className="flex items-center gap-2 mb-1.5">
            <span className={`${LABEL_CLASS} mb-0`}>Filtro por fecha</span>
            <div
              className="flex gap-1 ml-auto"
              role="group"
              aria-label="Modo de filtro de fecha"
            >
              {MODOS_FECHA.map(({ value, label, icon: Icono }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => onActualizar("modoFecha", value)}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                    filtros.modoFecha === value
                      ? "bg-[#30618C] text-white shadow-sm"
                      : "bg-gray-100 text-[#4C5A6D] hover:bg-[#E3EFFB]"
                  }`}
                >
                  <Icono size={12} aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {filtros.modoFecha === "mes" ? (
            /* Selects de año y mes: compatible con todos los navegadores */
            <div className="flex gap-2">
              <select
                value={anioSel}
                onChange={(e) => handleAnioChange(e.target.value)}
                aria-label="Seleccionar año"
                className={INPUT_CLASS}
              >
                <option value="">Año</option>
                {ANIOS.map((a) => (
                  <option key={a} value={String(a)}>
                    {a}
                  </option>
                ))}
              </select>
              <select
                value={mesSel}
                onChange={(e) => handleMesChange(e.target.value)}
                aria-label="Seleccionar mes"
                className={INPUT_CLASS}
              >
                <option value="">Mes</option>
                {MESES.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            /* Rango de fechas */
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="date"
                value={filtros.fechaDesde}
                onChange={(e) => onActualizar("fechaDesde", e.target.value)}
                aria-label="Fecha desde"
                title="Fecha desde"
                className={`${INPUT_CLASS} flex-1`}
              />
              <input
                type="date"
                value={filtros.fechaHasta}
                min={filtros.fechaDesde}
                onChange={(e) => onActualizar("fechaHasta", e.target.value)}
                aria-label="Fecha hasta"
                title="Fecha hasta"
                className={`${INPUT_CLASS} flex-1`}
              />
            </div>
          )}
        </div>
      </div>

      {/* Limpiar filtros */}
      {hayFiltrosActivos && (
        <div className="mt-3 pt-3 border-t border-gray-100 flex justify-end">
          <button
            type="button"
            onClick={onLimpiar}
            className="flex items-center gap-1.5 text-xs text-red-600 hover:text-red-800 font-medium transition-colors"
          >
            <X size={13} aria-hidden="true" />
            Limpiar filtros
          </button>
        </div>
      )}
    </div>
  );
};

export default FiltroBotAnalytics;
