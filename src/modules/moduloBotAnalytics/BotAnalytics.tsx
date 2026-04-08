import { motion } from "framer-motion";
import Header from "../../layouts/dashBoardLayout/Header/Header";
import Cards from "../../layouts/dashBoardLayout/cards/Cards";
import TableLayout from "../../layouts/dashBoardLayout/table/tableLayout";
import { cardsInfoBot } from "./utils/cardsInfo";
import { columnsAnalytics, columnsFallidas } from "./utils/tableInfo";
import { useFetch } from "../../global/hooks/useFetch";
import type { BotAnalyticsResumen } from "./types/botAnalyticsInfo";
import { useState } from "react";
import { BotMessageSquare, Flame } from "lucide-react";
import { useFiltroBotAnalytics } from "./hooks/useFiltroBotAnalytics";
import FiltroBotAnalytics from "./components/FiltroBotAnalytics";

const BotAnalytics = () => {
  const { data: todas } = useFetch<BotAnalyticsResumen[]>("BotAnalytics");
  const { data: fallidas } = useFetch<BotAnalyticsResumen[]>(
    "BotAnalytics/fallidas",
  );
  const [tab, setTab] = useState<"todas" | "fallidas">("todas");

  const totalPreguntas = (todas ?? []).reduce(
    (acc, x) => acc + x.frecuencia,
    0,
  );
  const totalRespondidas = (todas ?? [])
    .filter((x) => x.fueRespondida)
    .reduce((acc, x) => acc + x.frecuencia, 0);
  const totalFallidas = (fallidas ?? []).reduce(
    (acc, x) => acc + x.frecuencia,
    0,
  );
  const tendencias = (todas ?? []).filter((x) => x.frecuencia >= 10).length;

  const datosTabla = tab === "todas" ? (todas ?? []) : (fallidas ?? []);
  const columnas = tab === "todas" ? columnsAnalytics : columnsFallidas;

  const {
    filtros,
    datosFiltrados,
    actualizarFiltro,
    limpiarFiltros,
    hayFiltrosActivos,
  } = useFiltroBotAnalytics(datosTabla);

  return (
    <div className="flex-1 overflow-auto relative z-10">
      <Header title="Analytics del Bot" />

      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8">
        <div className="mb-6">
          <h1 className="font-bold tracking-tight text-[#263238] sm:text-3xl flex items-center gap-2">
            <BotMessageSquare size={28} className="text-[#30618C]" />
            Panel de Analytics — Roky
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Monitoreo de interacciones del chatbot Roky de Drs. Villalobos
          </p>
        </div>

        {/* Cards de resumen */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {cardsInfoBot(
            totalPreguntas,
            totalRespondidas,
            totalFallidas,
            tendencias,
          ).map((card) => (
            <Cards
              key={card.nombre}
              nombre={card.nombre}
              icon={card.icon}
              color={card.color}
              valor={card.valor}
            />
          ))}
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-3 mb-4">
          <button
            onClick={() => setTab("todas")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              tab === "todas"
                ? "bg-[#263238] text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Todas las preguntas
          </button>
          <button
            onClick={() => setTab("fallidas")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              tab === "fallidas"
                ? "bg-red-700 text-white"
                : "bg-red-50 text-red-600 hover:bg-red-100"
            }`}
          >
            Sin respuesta {totalFallidas > 0 && `(${totalFallidas})`}
          </button>
        </div>

        {/* Alerta de tendencias */}
        {tendencias > 0 && (
          <motion.div
            className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg text-orange-800 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Flame size={16} className="inline mr-1 text-orange-500" />
            <strong>{tendencias} pregunta(s)</strong> con 10 o más apariciones —
            considera actualizar el conocimiento del bot.
          </motion.div>
        )}

        {/* Filtros */}
        <FiltroBotAnalytics
          filtros={filtros}
          onActualizar={actualizarFiltro}
          onLimpiar={limpiarFiltros}
          hayFiltrosActivos={hayFiltrosActivos}
        />

        {/* Contador de resultados */}
        <p className="text-xs text-[#7B9BB5] mb-2">
          {datosFiltrados.length} de {datosTabla.length} resultado(s)
          {hayFiltrosActivos && " · filtros activos"}
        </p>

        {/* Tabla */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <TableLayout data={datosFiltrados} columns={columnas} />
        </motion.div>
      </main>
    </div>
  );
};

export default BotAnalytics;
