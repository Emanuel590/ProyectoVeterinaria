import { motion } from "framer-motion";
import { memo, useMemo, useState, useEffect, useCallback } from "react";
import type { Mascota, HistorialClinico } from "./types/mascota";
import type { VacunaResponse } from "../moduloVacunas/types/vacunas";
import type { ClienteResponse } from "../moduloClientes/types/clientesinfo";
import type { CitasResponse } from "../moduloCitas/types/citasInfo";
import Header from "../../layouts/dashBoardLayout/Header/Header";
import Cards from "../../layouts/dashBoardLayout/cards/Cards";
import PieChartBoard from "../../layouts/dashBoardLayout/charts/PieChartBoard";
import BarChartLayout from "../../layouts/dashBoardLayout/charts/BarChartLayout";
import BtnAgregar from "../../global/components/BTN/BtnAgregar";
import TableLayout from "../../layouts/dashBoardLayout/table/tableLayout";
import {
  CirclePlus,
  Eye,
  ClipboardList,
  Syringe,
  PawPrint,
  Search,
  Edit,
  Power,
  PowerOff,
  Bell,
  AlertTriangle,
} from "lucide-react";
import { toast } from "react-toastify";
import { useFetch } from "../../global/hooks/useFetch";
import ComboBox from "../../global/components/ComboBox";
import ModalRegistrarMascota from "./components/ModalRegistrarMascota";
import ModalHistorialClinico from "./components/ModalHistorialClinico";
import ModalVacunas from "./components/ModalVacunas";
import ModalEditarMascota from "./components/ModalEditarMascota";
import ModalConfirmarEstado from "./components/ModalConfirmarEstado";
import ModalDetalleHistorial from "./components/ModalDetalleHistorial";
import ModalDetalleVacuna from "./components/ModalDetalleVacuna";
import ModalEditarVacuna from "../moduloVacunas/components/ModalEditarVacuna";
import { useHistorialClinico } from "./hooks/useHistorialClinico";
import { useEstadisticasHistorial } from "./hooks/useEstadisticasHistorial";
import { useMetricasMascotas } from "./hooks/useMetricasMascotas";
import ModalEditarHistorial from "./components/ModalEditarHistorial";
import ModalConfirmarEliminarHistorial from "./components/ModalConfirmarEliminarHistorial";
import { getTipoConfig } from "./utils/historialTipoHelper";
import { useVacunas } from "../moduloVacunas/hooks/useVacunas";
import { useMascotas } from "./hooks/useMascotas";
import {
  useFiltrosEspecies,
  useFiltrosTiposHistorial,
  useFiltrosTiposVacunas,
} from "./hooks/useFiltrosDinamicos";
import Pagination from "./components/Pagination";
import type { Especies, EspeciesEstado, EspeciesResponse } from "../moduloEspecies/types/EspeciesType";
import { columnsEspecies } from "../moduloEspecies/utils/tableInfo";
import ModalAgregarEspecie from "../moduloEspecies/components/ModalAgregarEspecies";
import ModalEditarEspecie from "../moduloEspecies/components/ModalEditarEspecies";
import { CambiarEstadoEspecie } from "../moduloEspecies/Services/Especie.service";
import { columnsRazas } from "../moduloRazas/utils/tableInfo";
import type { RazasResponse } from "../moduloRazas/types/razasType";
import ModalAgregarRaza from "../moduloRazas/components/ModalAgregarRaza";
import ModalEditarRaza from "../moduloRazas/components/ModalEditarRaza";
import { CambiarEstadoRaza } from "../moduloRazas/Services/razas.service";

const CHART_COLORS = ["#3B82F6", "#8B5CF6", "#10B981"];
const ITEMS_PER_PAGE = 5;

const Mascotas = memo(() => {
  const [seleccionada, setSeleccionada] = useState<Mascota | null>(null);
  const [accionEstado, setAccionEstado] = useState<
    "Activar" | "Inactivar" | null
  >(null);
  const [tipoSeleccionado, setTipoSeleccionado] = useState<string>("Mascotas");
  const [historialSeleccionado, setHistorialSeleccionado] =
    useState<HistorialClinico | null>(null);
  const [vacunaSeleccionada, setVacunaSeleccionada] =
    useState<VacunaResponse | null>(null);
  const [vacunaParaEditar, setVacunaParaEditar] =
    useState<VacunaResponse | null>(null);
  const [historialParaEditar, setHistorialParaEditar] =
    useState<HistorialClinico | null>(null);
  const [historialParaEliminar, setHistorialParaEliminar] =
    useState<HistorialClinico | null>(null);
  const [filtroTipo, setFiltroTipo] = useState<string>("Todos");
  const [tabActiva, setTabActiva] = useState<
    "mascotas" | "historial" | "vacunas" | "alertas"
  >("mascotas");
  const [busquedaMascota, setBusquedaMascota] = useState("");
  const [busquedaHistorial, setBusquedaHistorial] = useState("");
  const [busquedaVacuna, setBusquedaVacuna] = useState("");
  const [filtroEspecie, setFiltroEspecie] = useState<string>("Todos");
  const [filtroTipoVacuna, setFiltroTipoVacuna] = useState<string>("Todos");
  const [mostrarInactivas, setMostrarInactivas] = useState(false);
  const [mostrarHistorialInactivo, setMostrarHistorialInactivo] =
    useState(false);
  const [mostrarVacunasInactivas, setMostrarVacunasInactivas] = useState(false);
  const [paginaMascotas, setPaginaMascotas] = useState(0);
  const [paginaHistorial, setPaginaHistorial] = useState(0);
  const [paginaVacunas, setPaginaVacunas] = useState(0);
  const [paginaAlertas, setPaginaAlertas] = useState(0);
  const [clienteAlertaSeleccionado, setClienteAlertaSeleccionado] =
    useState<string>("");
  const [mascotaAlertaSeleccionada, setMascotaAlertaSeleccionada] =
    useState<string>("");
  const [mostrarAlertasVencidas, setMostrarAlertasVencidas] = useState(false);
  const [busquedaAlerta, setBusquedaAlerta] = useState("");
  const [modalHistorialAbierto, setModalHistorialAbierto] = useState(false);
  const [mascotaParaHistorial, setMascotaParaHistorial] = useState<{
    id: string;
    nombre: string;
  } | null>(null);
  const [clienteSeleccionado, setClienteSeleccionado] = useState<string>("");
  const [mascotaSeleccionada, setMascotaSeleccionada] = useState<string>("");
  const [clienteVacunaSeleccionado, setClienteVacunaSeleccionado] =
    useState<string>("");
  const [mascotaVacunaSeleccionada, setMascotaVacunaSeleccionada] =
    useState<string>("");


  const { data: clientes } = useFetch<ClienteResponse[]>("Clientes");


  const { data: citasData, loading: loadingCitas } =
    useFetch<CitasResponse[]>("Citas");


  const clientesActivos = useMemo(() => {
    if (!clientes) return [];
    return clientes.filter((c) => c.estado === "Activo");
  }, [clientes]);


  useEffect(() => {
    setPaginaMascotas(0);
  }, [busquedaMascota, filtroEspecie, mostrarInactivas]);

  useEffect(() => {
    setPaginaHistorial(0);
  }, [busquedaHistorial, filtroTipo, mostrarHistorialInactivo]);

  useEffect(() => {
    setPaginaVacunas(0);
  }, [
    busquedaVacuna,
    filtroTipoVacuna,
    mostrarVacunasInactivas,
    mascotaVacunaSeleccionada,
  ]);

  // Hook para obtener mascotas
  const {
    mascotas,
    loading: loadingMascotas,
    recargar: recargarMascotas,
  } = useMascotas(mostrarInactivas);

  // Hook para obtener historiales
  const {
    obtenerTodos,
    eliminar,
    loading: loadingHistorial,
  } = useHistorialClinico();
  const [historiales, setHistoriales] = useState<HistorialClinico[]>([]);

  // Hook para obtener vacunas
  const {
    vacunas,
    loading: loadingVacunas,
    refetch: recargarVacunas,
  } = useVacunas();

  // Charts de mascotas
  const metricasMascotas = useMetricasMascotas(
    mascotas.length,
    historiales,
    vacunas,
  );

  // Rol hardcodeado
  const rolUsuario: "Veterinario" | "Recepcionista" = "Veterinario";

  const especiesDisponibles = useFiltrosEspecies(mascotas);
  const tiposHistorialDisponibles = useFiltrosTiposHistorial(historiales);
  const tiposVacunasDisponibles = useFiltrosTiposVacunas(vacunas);

  // Mascotas del cliente seleccionado (para tab Historial)
  const mascotasDelCliente = useMemo(() => {
    if (!clienteSeleccionado) return [];
    return mascotas.filter(
      (m) => m.clienteId === clienteSeleccionado && m.estado === "Activa",
    );
  }, [mascotas, clienteSeleccionado]);

  // Mascotas del cliente seleccionado (para tab Vacunas)
  const mascotasDelClienteVacuna = useMemo(() => {
    if (!clienteVacunaSeleccionado) return [];
    return mascotas.filter(
      (m) => m.clienteId === clienteVacunaSeleccionado && m.estado === "Activa",
    );
  }, [mascotas, clienteVacunaSeleccionado]);

  // Mascotas del cliente seleccionado (para tab Alertas)
  const mascotasDelClienteAlerta = useMemo(() => {
    if (!clienteAlertaSeleccionado) return [];
    return mascotas.filter((m) => m.clienteId === clienteAlertaSeleccionado);
  }, [mascotas, clienteAlertaSeleccionado]);

  // Resetear mascota seleccionada cuando cambia el cliente (historial)
  useEffect(() => {
    setMascotaSeleccionada("");
  }, [clienteSeleccionado]);

  // Resetear mascota alerta cuando cambia el cliente alerta
  useEffect(() => {
    setMascotaAlertaSeleccionada("");
  }, [clienteAlertaSeleccionado]);

  // Resetear mascota vacuna cuando cambia el cliente vacuna
  useEffect(() => {
    setMascotaVacunaSeleccionada("");
  }, [clienteVacunaSeleccionado]);

  // Historiales filtrados
  const historialesFiltrados = useMemo(() => {
    return historiales.filter((h) => {
      const cumpleMascota =
        !mascotaSeleccionada || h.mascotaId === mascotaSeleccionada;
      const cumpleTipo = filtroTipo === "Todos" || h.tipo === filtroTipo;
      const cumpleBusqueda =
        !busquedaHistorial ||
        h.diagnostico.toLowerCase().includes(busquedaHistorial.toLowerCase()) ||
        h.veterinario.toLowerCase().includes(busquedaHistorial.toLowerCase()) ||
        h.tipo.toLowerCase().includes(busquedaHistorial.toLowerCase());
      return cumpleMascota && cumpleTipo && cumpleBusqueda;
    });
  }, [historiales, mascotaSeleccionada, filtroTipo, busquedaHistorial]);

  // Mascotas filtradas
  const mascotasFiltradas = useMemo(() => {
    const termino = busquedaMascota.toLowerCase().trim();

    return mascotas.filter((m) => {
      const cumpleEspecie =
        filtroEspecie === "Todos" || m.especie === filtroEspecie;
      const cumpleBusqueda =
        !termino ||
        m.nombre.toLowerCase().includes(termino) ||
        m.especie.toLowerCase().includes(termino) ||
        m.raza.toLowerCase().includes(termino) ||
        m.clienteNombre.toLowerCase().includes(termino);

      return cumpleEspecie && cumpleBusqueda;
    });
  }, [busquedaMascota, mascotas, filtroEspecie]);

  // Vacunas filtradas
  const vacunasFiltradas = useMemo(() => {
    return vacunas.filter((v) => {
      const cumpleMascota =
        !mascotaVacunaSeleccionada || v.mascotaID === mascotaVacunaSeleccionada;
      const cumpleTipo =
        filtroTipoVacuna === "Todos" || v.tipoVacunaNombre === filtroTipoVacuna;
      const cumpleBusqueda =
        !busquedaVacuna ||
        v.tipoVacunaNombre
          ?.toLowerCase()
          .includes(busquedaVacuna.toLowerCase()) ||
        v.nombreMascota?.toLowerCase().includes(busquedaVacuna.toLowerCase()) ||
        v.nombreEmpleado?.toLowerCase().includes(busquedaVacuna.toLowerCase());
      return cumpleMascota && cumpleTipo && cumpleBusqueda;
    });
  }, [vacunas, filtroTipoVacuna, busquedaVacuna, mascotaVacunaSeleccionada]);

  // Total de alertas activas (badge en el tab)
  const totalAlertasActivas = useMemo(() => {
    return vacunas.filter(
      (v) => v.estaVencida || (!v.estaVencida && v.diasParaVencer <= 60),
    ).length;
  }, [vacunas]);

  // Alertas filtradas
  const alertasFiltradas = useMemo(() => {
    const resultado = vacunas.filter((v) => {
      const esVigente = !v.estaVencida && v.diasParaVencer <= 60;
      const esVencida = v.estaVencida;

      // Filtrar según checkbox
      if (!mostrarAlertasVencidas && !esVigente) return false;
      if (!esVigente && !esVencida) return false;

      // Filtro por mascota seleccionada para alertas
      if (
        mascotaAlertaSeleccionada &&
        v.mascotaID !== mascotaAlertaSeleccionada
      )
        return false;

      // Filtro por cliente (vía mascota)
      if (clienteAlertaSeleccionado) {
        const mascota = mascotas.find((m) => m.id === v.mascotaID);
        if (!mascota || mascota.clienteId !== clienteAlertaSeleccionado)
          return false;
      }

      // Búsqueda de texto
      if (busquedaAlerta) {
        const termino = busquedaAlerta.toLowerCase();
        const coincide =
          v.tipoVacunaNombre?.toLowerCase().includes(termino) ||
          v.nombreMascota?.toLowerCase().includes(termino) ||
          v.nombreEmpleado?.toLowerCase().includes(termino);
        if (!coincide) return false;
      }

      return true;
    });

    // Vigentes primero (menos días = más urgente), luego vencidas
    return resultado.sort((a, b) => {
      if (!a.estaVencida && b.estaVencida) return -1;
      if (a.estaVencida && !b.estaVencida) return 1;
      return a.diasParaVencer - b.diasParaVencer;
    });
  }, [
    vacunas,
    mostrarAlertasVencidas,
    mascotaAlertaSeleccionada,
    clienteAlertaSeleccionado,
    busquedaAlerta,
    mascotas,
  ]);

  // Paginación - Mascotas
  const mascotasPaginadas = useMemo(() => {
    const inicio = paginaMascotas * ITEMS_PER_PAGE;
    return mascotasFiltradas.slice(inicio, inicio + ITEMS_PER_PAGE);
  }, [mascotasFiltradas, paginaMascotas]);

  const totalPaginasMascotas = Math.ceil(
    mascotasFiltradas.length / ITEMS_PER_PAGE,
  );

  // Paginación - Historial
  const historialesPaginados = useMemo(() => {
    const inicio = paginaHistorial * ITEMS_PER_PAGE;
    return historialesFiltrados.slice(inicio, inicio + ITEMS_PER_PAGE);
  }, [historialesFiltrados, paginaHistorial]);

  const totalPaginasHistorial = Math.ceil(
    historialesFiltrados.length / ITEMS_PER_PAGE,
  );

  // Paginación - Vacunas
  const vacunasPaginadas = useMemo(() => {
    const inicio = paginaVacunas * ITEMS_PER_PAGE;
    return vacunasFiltradas.slice(inicio, inicio + ITEMS_PER_PAGE);
  }, [vacunasFiltradas, paginaVacunas]);

  const totalPaginasVacunas = Math.ceil(
    vacunasFiltradas.length / ITEMS_PER_PAGE,
  );

  // Paginación - Alertas
  const alertasPaginadas = useMemo(() => {
    const inicio = paginaAlertas * ITEMS_PER_PAGE;
    return alertasFiltradas.slice(inicio, inicio + ITEMS_PER_PAGE);
  }, [alertasFiltradas, paginaAlertas]);

  const totalPaginasAlertas = Math.ceil(
    alertasFiltradas.length / ITEMS_PER_PAGE,
  );

  // Resetear página de alertas cuando cambian filtros
  useEffect(() => {
    setPaginaAlertas(0);
  }, [
    busquedaAlerta,
    mostrarAlertasVencidas,
    clienteAlertaSeleccionado,
    mascotaAlertaSeleccionada,
  ]);

  // Hook para estadísticas
  const { distribucionEspecies, consultasPorMes } = useEstadisticasHistorial(
    historiales,
    vacunas,
    citasData ?? [],
  );

  // Cargar historiales
  const cargarHistoriales = useCallback(async () => {
    try {
      const data = await obtenerTodos();
      setHistoriales(data);
    } catch (error) {
      setHistoriales([]);
    }
  }, [obtenerTodos]);

  useEffect(() => {
    cargarHistoriales();
  }, [cargarHistoriales]);

  const recargarHistoriales = useCallback(async () => {
    try {
      const data = await obtenerTodos();
      setHistoriales(data);

      // Actualizar historialSeleccionado
      setHistorialSeleccionado((prev) => {
        if (!prev) return null;
        const historialActualizado = data.find((h) => h.id === prev.id);
        return historialActualizado || prev;
      });
    } catch (error) {
      // silencioso
    }
  }, [obtenerTodos]);

  const handleHistorialActualizado = useCallback(() => {
    recargarHistoriales();
  }, [recargarHistoriales]);

  const abrirModal = useCallback((id: string) => {
    const el = document.getElementById(id) as HTMLInputElement | null;
    if (el) el.checked = true;
  }, []);

  const handleEditar = useCallback(
    (m: Mascota) => {
      setSeleccionada(m);
      abrirModal("modal-editar-mascota");
    },
    [abrirModal],
  );

  const handleEstado = useCallback(
    (m: Mascota) => {
      setSeleccionada(m);
      setAccionEstado(m.estado === "Activa" ? "Inactivar" : "Activar");
      abrirModal("modal-confirmar-estado");
    },
    [abrirModal],
  );

  const handleVerHistorial = useCallback(
    (h: HistorialClinico) => {
      setHistorialSeleccionado(h);
      abrirModal("modal-detalle-historial");
    },
    [abrirModal],
  );

  const handleVerVacuna = useCallback(
    (v: VacunaResponse) => {
      setVacunaSeleccionada(v);
      abrirModal("modal-detalle-vacuna");
    },
    [abrirModal],
  );

  const handleEditarVacuna = useCallback(
    (v: VacunaResponse) => {
      setVacunaParaEditar(v);
      abrirModal("modal-editar-vacuna");
    },
    [abrirModal],
  );

  const handleEditarHistorial = useCallback(
    (h: HistorialClinico) => {
      setHistorialParaEditar(h);
      abrirModal("modal-editar-historial");
    },
    [abrirModal],
  );

  const handleEliminarHistorial = useCallback(
    (h: HistorialClinico) => {
      setHistorialParaEliminar(h);
      abrirModal("modal-confirmar-eliminar-historial");
    },
    [abrirModal],
  );

  const confirmarEliminarHistorial = useCallback(async () => {
    if (!historialParaEliminar) return;

    const exito = await eliminar(historialParaEliminar.id);

    if (exito) {
      toast.success("Historial eliminado exitosamente");
      const checkbox = document.getElementById(
        "modal-confirmar-eliminar-historial",
      ) as HTMLInputElement;
      if (checkbox) checkbox.checked = false;
      setHistorialParaEliminar(null);
      await recargarHistoriales();
    } else {
      toast.error("Error al eliminar el historial");
    }
  }, [historialParaEliminar, eliminar, recargarHistoriales]);

  // Al confirmar cambio de estado: si se inactivó, activar mostrarInactivas para ver el badge de cambio
  const handleConfirmarEstado = useCallback(() => {
    if (accionEstado === "Inactivar") {
      setMostrarInactivas(true); // esto recarga las mascotas incluyendo la recién inactivada
    } else {
      recargarMascotas();
    }
  }, [accionEstado, recargarMascotas]);

  const [dataEspecies, setDataEspecies] = useState<EspeciesResponse[]>([]);
  const [dataRazas, setDataRazas] = useState<RazasResponse[]>([]);

  const [especieParaEditar, setEspecieParaEditar] = useState<EspeciesResponse | null>(null);
  
  const [razaParaEditar, setRazaParaEditar] = useState<RazasResponse | null>(null);

  const { data, refetch } = useFetch<EspeciesResponse[]>('Especies')
    const { data : razasData, refetch : refetechRazas } = useFetch<RazasResponse[]>('Razas')

  useEffect(() => {
    setDataEspecies(data ?? []);
  }, [data]);

  useEffect(() => {
    setDataRazas(razasData ?? []);
  },  [razasData]);

const onEstado = async (id: number) => {
    const especie = dataEspecies.find((e) => e.especieID === id);
    if (!especie) return toast.error("No se encontró la especie");

    const nuevoEstadoID: EspeciesEstado = { estadoID: especie.estado === "Activo" ? 2 : 1 };

    try {
        await CambiarEstadoEspecie(id, nuevoEstadoID);
        toast.success("Estado actualizado");
        refetch();
    } catch (e: any) {
        toast.error(e?.message ?? "No se pudo actualizar el estado");
    }
};

  const onEdit = (id: number) => {
    const especie = dataEspecies.find((e) => e.especieID === id) ?? null;
    setEspecieParaEditar(especie);
    abrirModal("modal-editar-especie");
  };

    const onEditRaza = (id: number) => {
    const raza = dataRazas.find((e) => e.razaID === id) ?? null;
    setRazaParaEditar(raza);
    abrirModal("modal-editar-razas");
  };
  const onEstadoRaza = async (id: number) => {
  const raza = (dataRazas ?? []).find((x) => x.razaID === id);

  if (!raza) {
    return toast.error("No se encontró la raza");
  }

  let nuevoEstadoID = 1;

  if (raza.estadoNombre === "Activo") {
    nuevoEstadoID = 2;
  } else if (raza.estadoNombre === "Inactivo") {
    nuevoEstadoID = 1;
  }

  try {
    await CambiarEstadoRaza(id, { estadoID: nuevoEstadoID });
    toast.success("Estado actualizado correctamente");
    refetechRazas();
  } catch (error: any) {
    toast.error(error?.message ?? "No se pudo cambiar el estado");
  }
};

  return (
    <div className="flex-1 overflow-auto relative z-10">
      <Header title="Mascotas" />
      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8">
        <h1 className="font-bold tracking-tight text-[#263238] sm:text-3xl mb-6">
          Gestión de Mascotas - Drs. Villalobos
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            {loadingMascotas || loadingHistorial || loadingVacunas
              ? [1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="bg-white p-6 rounded-lg shadow-md animate-pulse"
                >
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                </div>
              ))
              : metricasMascotas.map((item) => (
                <Cards
                  key={item.titulo}
                  nombre={item.titulo}
                  icon={item.icono}
                  color={item.color}
                  valor={item.valor}
                />
              ))}
          </div>

          <div className="flex justify-start gap-3 space-y-2">
            <button className={`btn ${tipoSeleccionado === "Mascotas" ? "btn-primary" : "btn-outline"}`} onClick={() => setTipoSeleccionado("Mascotas")}>Gestión de Mascotas</button>
            <button className={`btn ${tipoSeleccionado === "Tipos" ? "btn-primary" : "btn-outline"}`} onClick={() => setTipoSeleccionado("Tipos")}>Gestión de Tipos</button>
          </div>
          {
            tipoSeleccionado === "Mascotas" ?
              (
                <>
                  <div>
                    <div>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                        {/* Gráfico de Distribución por Tipo de Consulta */}
                        <div className="bg-white p-6 rounded-lg shadow-md">
                          <h2 className="text-xl font-semibold mb-4 text-[#263238]">
                            Distribución por Servicio
                          </h2>
                          {loadingCitas ? (
                            <div className="flex justify-center items-center h-64">
                              <span className="loading loading-spinner loading-lg"></span>
                            </div>
                          ) : distribucionEspecies.length === 0 ? (
                            <div className="flex flex-col justify-center items-center h-64 text-gray-400">
                              <ClipboardList size={48} className="mb-2" />
                              <p>Sin datos para mostrar</p>
                            </div>
                          ) : (
                            <div style={{ width: "100%", height: "300px" }}>
                              <PieChartBoard
                                orderStatusData={distribucionEspecies}
                                COLORS={CHART_COLORS}
                              />
                            </div>
                          )}
                        </div>

                        {/* Gráfico de Consultas por Mes */}
                        <div className="bg-white p-6 rounded-lg shadow-md">
                          <h2 className="text-xl font-semibold mb-4 text-[#263238]">
                            Consultas y Vacunas (Últimos 6 meses)
                          </h2>
                          {loadingHistorial || loadingVacunas ? (
                            <div className="flex justify-center items-center h-64">
                              <span className="loading loading-spinner loading-lg"></span>
                            </div>
                          ) : consultasPorMes.length === 0 ||
                            consultasPorMes.every((m) => m.uv === 0 && m.pv === 0) ? (
                            <div className="flex flex-col justify-center items-center h-64 text-gray-400">
                              <ClipboardList size={48} className="mb-2" />
                              <p>Sin datos para mostrar</p>
                            </div>
                          ) : (
                            <div style={{ width: "100%", height: "300px" }}>
                              <BarChartLayout
                                data={consultasPorMes}
                                isAnimationActive={false}
                                bar1Key="uv"
                                bar1Name="Consultas"
                                bar1Color="#3B82F6"
                                bar2Key="pv"
                                bar2Name="Vacunas"
                              />
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Tabs: Mascotas, Historial Clínico y Vacunas */}
                      <div className="bg-white p-6 rounded-lg shadow-md mt-8">
                        <div className="flex justify-between items-center mb-6">
                          <h2 className="text-xl font-semibold text-[#263238]">
                            Información Médica
                          </h2>
                        </div>

<<<<<<< HEAD
                        {/* Tabs Navigation */}
                        <div className="flex gap-2 mb-6 border-b-2 border-gray-200 pb-2">
                          <button
                            className={`flex items-center gap-2 px-4 py-2 rounded-t-lg font-medium transition-colors ${tabActiva === "mascotas"
                              ? "bg-[#30618C] text-white border-2 border-[#30618C]"
                              : "bg-white text-[#30618C] border-2 border-gray-300 hover:border-[#30618C] hover:bg-[#E3EFFB]"
                              }`}
                            onClick={() => setTabActiva("mascotas")}
                          >
                            <PawPrint size={18} />
                            <span>Mascotas</span>
                          </button>

                          <button
                            className={`flex items-center gap-2 px-4 py-2 rounded-t-lg font-medium transition-colors ${tabActiva === "vacunas"
                              ? "bg-[#30618C] text-white border-2 border-[#30618C]"
                              : "bg-white text-[#30618C] border-2 border-gray-300 hover:border-[#30618C] hover:bg-[#E3EFFB]"
                              }`}
                            onClick={() => setTabActiva("vacunas")}
                          >
                            <Syringe size={18} />
                            <span>Vacunas Aplicadas</span>
                          </button>
                          <button
                            className={`flex items-center gap-2 px-4 py-2 rounded-t-lg font-medium transition-colors relative ${tabActiva === "alertas"
                              ? "bg-[#C0392B] text-white border-2 border-[#C0392B]"
                              : "bg-white text-[#C0392B] border-2 border-gray-300 hover:border-[#C0392B] hover:bg-red-50"
                              }`}
                            onClick={() => setTabActiva("alertas")}
                          >
                            <Bell size={18} />
                            <span>Alertas</span>
                            {totalAlertasActivas > 0 && (
                              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                {totalAlertasActivas > 9 ? "9+" : totalAlertasActivas}
                              </span>
                            )}
                          </button>
                        </div>
=======
            {/* Tabs Navigation */}
            <div className="flex gap-2 mb-6 border-b-2 border-gray-200 pb-2">
              <button
                className={`flex items-center gap-2 px-4 py-2 rounded-t-lg font-medium transition-colors ${
                  tabActiva === "mascotas"
                    ? "bg-[#30618C] text-white border-2 border-[#30618C]"
                    : "bg-white text-[#30618C] border-2 border-gray-300 hover:border-[#30618C] hover:bg-[#E3EFFB]"
                }`}
                onClick={() => setTabActiva("mascotas")}
              >
                <PawPrint size={18} />
                <span>Mascotas</span>
              </button>
              <button
                className={`flex items-center gap-2 px-4 py-2 rounded-t-lg font-medium transition-colors ${
                  tabActiva === "vacunas"
                    ? "bg-[#30618C] text-white border-2 border-[#30618C]"
                    : "bg-white text-[#30618C] border-2 border-gray-300 hover:border-[#30618C] hover:bg-[#E3EFFB]"
                }`}
                onClick={() => setTabActiva("vacunas")}
              >
                <Syringe size={18} />
                <span>Vacunas Aplicadas</span>
              </button>
              <button
                className={`flex items-center gap-2 px-4 py-2 rounded-t-lg font-medium transition-colors relative ${
                  tabActiva === "alertas"
                    ? "bg-[#C0392B] text-white border-2 border-[#C0392B]"
                    : "bg-white text-[#C0392B] border-2 border-gray-300 hover:border-[#C0392B] hover:bg-red-50"
                }`}
                onClick={() => setTabActiva("alertas")}
              >
                <Bell size={18} />
                <span>Alertas</span>
                {totalAlertasActivas > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {totalAlertasActivas > 9 ? "9+" : totalAlertasActivas}
                  </span>
                )}
              </button>
            </div>
>>>>>>> 332c73c20009d1482990b9550d97187f1ba5221d

                        {/* Tab Content: Mascotas */}
                        {tabActiva === "mascotas" && (
                          <div>
                            {/* Buscador, Checkbox y Botón en una línea */}
                            <div className="flex items-center gap-3 mb-3">
                              <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input
                                  type="text"
                                  placeholder="Buscar por nombre, especie, raza o dueño..."
                                  className="input input-bordered input-sm w-full pl-10"
                                  value={busquedaMascota}
                                  onChange={(e) => setBusquedaMascota(e.target.value)}
                                />
                              </div>

                              <div className="form-control">
                                <label className="label cursor-pointer gap-2 p-0">
                                  <input
                                    type="checkbox"
                                    className="checkbox checkbox-sm checkbox-primary"
                                    checked={mostrarInactivas}
                                    onChange={(e) => setMostrarInactivas(e.target.checked)}
                                  />
                                  <span className="label-text whitespace-nowrap">
                                    Mostrar Inactivos
                                  </span>
                                </label>
                              </div>

                              <BtnAgregar
                                icon={<CirclePlus />}
                                title="Mascota"
                                color="#73B2D9"
                                modalName="modal-registrar-mascota"
                              />
                            </div>

                            {/* Botones de filtro por especie */}
                            <div className="flex gap-2 flex-wrap mb-4">
                              <button
                                onClick={() => setFiltroEspecie("Todos")}
                                className={`btn btn-xs ${filtroEspecie === "Todos"
                                  ? "bg-[#30618C] hover:bg-[#254964] text-white border-[#30618C]"
                                  : "btn-ghost hover:bg-[#E3EFFB] text-[#30618C]"
                                  }`}
                              >
                                Todos
                              </button>
                              {especiesDisponibles.map((especie) => (
                                <button
                                  key={especie}
                                  onClick={() => setFiltroEspecie(especie)}
                                  className={`btn btn-xs ${filtroEspecie === especie
                                    ? "bg-[#30618C] hover:bg-[#254964] text-white border-[#30618C]"
                                    : "btn-ghost hover:bg-[#E3EFFB] text-[#30618C]"
                                    }`}
                                >
                                  {especie}
                                </button>
                              ))}
                            </div>

                            {loadingMascotas ? (
                              <div className="flex justify-center items-center py-8">
                                <div className="loading loading-spinner loading-lg text-blue-500"></div>
                                <span className="ml-3 text-gray-600">
                                  Cargando mascotas...
                                </span>
                              </div>
                            ) : mascotasFiltradas.length === 0 ? (
                              <div className="text-center py-8 text-gray-500">
                                <PawPrint
                                  className="mx-auto mb-3 text-gray-400"
                                  size={48}
                                />
                                <p className="text-lg font-semibold">
                                  {busquedaMascota
                                    ? "No se encontraron mascotas"
                                    : "No hay mascotas registradas"}
                                </p>
                                <p className="text-sm mt-2">
                                  {busquedaMascota
                                    ? `No hay resultados para "${busquedaMascota}"`
                                    : "Agrega la primera mascota al sistema"}
                                </p>
                              </div>
                            ) : (
                              <div className="space-y-4">
                                {mascotasPaginadas.map((m) => {
                                  const activa = m.estado === "Activa";
                                  const colores: Record<string, string> = {
                                    Activa: "badge-success",
                                    Inactiva: "badge-warning",
                                    Fallecida: "badge-error",
                                  };
                                  return (
                                    <div
                                      key={m.id}
                                      className="border-l-4 border-blue-500 pl-6 py-4 hover:bg-gray-50 transition-colors rounded-r shadow-sm"
                                    >
                                      <div className="flex justify-between items-center gap-4">
                                        <div className="flex-1">
                                          <div className="flex items-center gap-3 mb-3">
                                            <PawPrint size={22} className="text-blue-500" />
                                            <span className="font-bold text-[#263238] text-xl">
                                              {m.nombre}
                                            </span>
                                            <span
                                              className={`badge badge-md ${colores[m.estado] || "badge-ghost"} gap-2 text-white font-semibold`}
                                            >
                                              {m.estado}
                                            </span>
                                          </div>
                                          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-base text-gray-700 mt-3">
                                            <p>
                                              <span className="font-semibold">
                                                Especie:
                                              </span>{" "}
                                              {m.especie}
                                            </p>
                                            <p>
                                              <span className="font-semibold">Raza:</span>{" "}
                                              {m.raza}
                                            </p>
                                            <p>
                                              <span className="font-semibold">Edad:</span>{" "}
                                              {m.edad} años
                                            </p>
                                            <p>
                                              <span className="font-semibold">Dueño:</span>{" "}
                                              {m.clienteNombre}
                                            </p>
                                          </div>
                                          <p className="text-sm text-gray-500 mt-3">
                                            Registrado:{" "}
                                            {new Date(m.fechaRegistro).toLocaleDateString(
                                              "es-CR",
                                            )}
                                          </p>
                                        </div>
                                        <div className="flex items-start gap-3">
                                          <button
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              handleEditar(m);
                                            }}
                                            className="btn btn-sm btn-ghost text-blue-600 hover:text-blue-800 hover:bg-blue-50 flex-col gap-1 h-auto py-2 px-3"
                                            title="Editar mascota"
                                            type="button"
                                          >
                                            <Edit size={20} />
                                            <span className="text-xs font-medium">
                                              Editar
                                            </span>
                                          </button>
                                          {activa ? (
                                            <button
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                handleEstado(m);
                                              }}
                                              className="btn btn-sm btn-ghost text-red-600 hover:text-red-800 hover:bg-red-50 flex-col gap-1 h-auto py-2 px-3"
                                              title="Inactivar"
                                              type="button"
                                            >
                                              <PowerOff size={20} />
                                              <span className="text-xs font-medium">
                                                Inactivar
                                              </span>
                                            </button>
                                          ) : (
                                            <button
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                handleEstado(m);
                                              }}
                                              className="btn btn-sm btn-ghost text-green-600 hover:text-green-800 hover:bg-green-50 flex-col gap-1 h-auto py-2 px-3"
                                              title="Activar"
                                              type="button"
                                            >
                                              <Power size={20} />
                                              <span className="text-xs font-medium">
                                                Activar
                                              </span>
                                            </button>
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            )}

                            {/* Paginación */}
                            <Pagination
                              currentPage={paginaMascotas}
                              totalPages={totalPaginasMascotas}
                              onPageChange={setPaginaMascotas}
                              canPreviousPage={paginaMascotas > 0}
                              canNextPage={paginaMascotas < totalPaginasMascotas - 1}
                            />
                          </div>
                        )}


<<<<<<< HEAD
=======
                                <ComboBox
                                  value={
                                    mascotasDelCliente.find(
                                      (m) => m.id === mascotaSeleccionada,
                                    )?.nombre || ""
                                  }
                                  onChange={(nombre) => {
                                    const mascota = mascotasDelCliente.find(
                                      (m) => m.nombre === nombre,
                                    );
                                    setMascotaSeleccionada(mascota?.id || "");
                                  }}
                                  options={mascotasDelCliente.map((m) => m.nombre)}
                                  placeholder={
                                    clienteSeleccionado
                                      ? "Seleccionar mascota..."
                                      : "Primero seleccione un cliente"
                                  }
                                  label="Mascota"
                                  allowCustom={false}
                                  className={!clienteSeleccionado ? "opacity-50" : ""}
                                />
                              </div>

                              {mascotaSeleccionada && (
                                <div className="flex items-center justify-between bg-white rounded-lg p-3 border border-blue-300">
                                  <div className="flex items-center gap-2">
                                    <PawPrint className="text-blue-600" size={20} />
                                    <span className="text-sm font-medium text-gray-700">
                                      Mostrando historiales de:{" "}
                                      <span className="text-blue-600 font-semibold">
                                        {
                                          mascotasDelCliente.find(
                                            (m) => m.id === mascotaSeleccionada,
                                          )?.nombre
                                        }
                                      </span>
                                    </span>
                                  </div>
                                  <button
                                    onClick={() => {
                                      const mascota = mascotasDelCliente.find(
                                        (m) => m.id === mascotaSeleccionada,
                                      );
                                      if (mascota) {
                                        setMascotaParaHistorial({
                                          id: mascota.id,
                                          nombre: mascota.nombre,
                                        });
                                        setModalHistorialAbierto(true);
                                      }
                                    }}
                                    className="btn btn-sm bg-[#73B2D9] hover:bg-[#5a94b8] text-white border-none"
                                  >
                                    <CirclePlus size={16} /> Nuevo Historial
                                  </button>
                                </div>
                              )}
                            </div>

                            {/* Buscador y filtros - solo se muestran si hay mascota seleccionada */}
                            {mascotaSeleccionada && (
                              <>
                                <div className="flex items-center gap-3 mb-3">
                                  <div className="relative flex-1">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                    <input
                                      type="text"
                                      placeholder="Buscar por diagnóstico, veterinario o tipo..."
                                      className="input input-bordered input-sm w-full pl-10"
                                      value={busquedaHistorial}
                                      onChange={(e) => setBusquedaHistorial(e.target.value)}
                                    />
                                  </div>

                                  <div className="form-control">
                                    <label className="label cursor-pointer gap-2 p-0">
                                      <input
                                        type="checkbox"
                                        className="checkbox checkbox-sm checkbox-primary"
                                        checked={mostrarHistorialInactivo}
                                        onChange={(e) =>
                                          setMostrarHistorialInactivo(e.target.checked)
                                        }
                                      />
                                      <span className="label-text whitespace-nowrap">
                                        Mostrar Inactivos
                                      </span>
                                    </label>
                                  </div>
                                </div>

                                {/* Botones de filtro */}
                                <div className="flex gap-2 flex-wrap mb-4">
                                  <button
                                    onClick={() => setFiltroTipo("Todos")}
                                    className={`btn btn-xs ${filtroTipo === "Todos"
                                      ? "bg-[#30618C] hover:bg-[#254964] text-white border-[#30618C]"
                                      : "btn-ghost hover:bg-[#E3EFFB] text-[#30618C]"
                                      }`}
                                  >
                                    Todos
                                  </button>
                                  {tiposHistorialDisponibles.map((tipo) => (
                                    <button
                                      key={tipo}
                                      onClick={() => setFiltroTipo(tipo)}
                                      className={`btn btn-xs ${filtroTipo === tipo
                                        ? "bg-[#30618C] hover:bg-[#254964] text-white border-[#30618C]"
                                        : "btn-ghost hover:bg-[#E3EFFB] text-[#30618C]"
                                        }`}
                                    >
                                      {tipo}
                                    </button>
                                  ))}
                                </div>
                              </>
                            )}

                            {!mascotaSeleccionada ? (
                              <div className="text-center py-12 text-gray-500">
                                <ClipboardList
                                  className="mx-auto mb-4 text-gray-300"
                                  size={64}
                                />
                                <p className="text-lg font-semibold mb-2">
                                  Seleccione un Cliente y Mascota
                                </p>
                                <p className="text-sm">
                                  Para ver o gestionar el historial clínico, primero debe
                                  seleccionar un cliente y una de sus mascotas
                                </p>
                              </div>
                            ) : loadingHistorial ? (
                              <div className="flex justify-center items-center py-8">
                                <span className="loading loading-spinner loading-lg text-blue-500"></span>
                                <span className="ml-3 text-gray-600">
                                  Cargando historial...
                                </span>
                              </div>
                            ) : historialesFiltrados.length === 0 ? (
                              <div className="text-center py-8 text-gray-500">
                                <ClipboardList
                                  className="mx-auto mb-3 text-gray-400"
                                  size={48}
                                />
                                <p className="text-lg font-semibold">
                                  {busquedaHistorial || filtroTipo !== "Todos"
                                    ? "No se encontraron registros"
                                    : "Sin historial clínico"}
                                </p>
                                <p className="text-sm mt-2">
                                  {busquedaHistorial
                                    ? `No hay resultados para "${busquedaHistorial}"`
                                    : filtroTipo !== "Todos"
                                      ? `No hay registros de tipo "${filtroTipo}"`
                                      : "Esta mascota aún no tiene registros en su historial clínico"}
                                </p>
                              </div>
                            ) : (
                              <div className="space-y-3">
                                {historialesPaginados.map((h) => (
                                  <div
                                    key={h.id}
                                    className="border-l-4 border-blue-500 pl-4 py-2 hover:bg-gray-50 transition-colors cursor-pointer rounded-r"
                                  >
                                    <div className="flex justify-between items-start">
                                      <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                          {(() => {
                                            const config = getTipoConfig(h.tipo);
                                            const IconComponent = config.icon;
                                            return (
                                              <span
                                                className={`badge badge-sm ${config.badgeClass} gap-2 text-white`}
                                              >
                                                <IconComponent size={14} />
                                                {h.tipo}
                                              </span>
                                            );
                                          })()}
                                        </div>
                                        <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                                          {h.diagnostico}
                                        </p>
                                        <p className="text-xs text-gray-500 mt-1">
                                          Dr. {h.veterinario}
                                        </p>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <span className="text-xs text-gray-500">
                                          {h.fecha}
                                        </span>
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleVerHistorial(h);
                                          }}
                                          className="btn btn-xs btn-ghost text-blue-600 hover:text-blue-800"
                                          title="Ver detalle completo"
                                          type="button"
                                        >
                                          <Eye size={16} />
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Paginación */}
                            <Pagination
                              currentPage={paginaHistorial}
                              totalPages={totalPaginasHistorial}
                              onPageChange={setPaginaHistorial}
                              canPreviousPage={paginaHistorial > 0}
                              canNextPage={paginaHistorial < totalPaginasHistorial - 1}
                            />
                          </div>
                        )}
>>>>>>> 332c73c20009d1482990b9550d97187f1ba5221d

                        {/* Tab Content: Vacunas */}
                        {tabActiva === "vacunas" && (
                          <div>
                            {/* Selección de Cliente y Mascota */}
                            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-4">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <ComboBox
                                  value={
                                    clientesActivos.find(
                                      (c) => c.userID === clienteVacunaSeleccionado,
                                    )?.nombre || ""
                                  }
                                  onChange={(nombre) => {
                                    const cliente = clientesActivos.find(
                                      (c) => c.nombre === nombre,
                                    );
                                    setClienteVacunaSeleccionado(cliente?.userID || "");
                                  }}
                                  options={clientesActivos.map((c) => c.nombre)}
                                  placeholder="Seleccionar cliente..."
                                  label="Cliente (Dueño)"
                                  allowCustom={false}
                                />
                                <ComboBox
                                  value={
                                    mascotasDelClienteVacuna.find(
                                      (m) => m.id === mascotaVacunaSeleccionada,
                                    )?.nombre || ""
                                  }
                                  onChange={(nombre) => {
                                    const mascota = mascotasDelClienteVacuna.find(
                                      (m) => m.nombre === nombre,
                                    );
                                    setMascotaVacunaSeleccionada(mascota?.id || "");
                                  }}
                                  options={mascotasDelClienteVacuna.map((m) => m.nombre)}
                                  placeholder={
                                    clienteVacunaSeleccionado
                                      ? "Seleccionar mascota..."
                                      : "Primero seleccione un cliente"
                                  }
                                  label="Mascota"
                                  allowCustom={false}
                                  className={!clienteVacunaSeleccionado ? "opacity-50" : ""}
                                />
                              </div>

                              {mascotaVacunaSeleccionada && (
                                <div className="flex items-center justify-between bg-white rounded-lg p-3 border border-purple-300">
                                  <div className="flex items-center gap-2">
                                    <Syringe className="text-purple-600" size={20} />
                                    <span className="text-sm font-medium text-gray-700">
                                      Mostrando vacunas de:{" "}
                                      <span className="text-purple-600 font-semibold">
                                        {
                                          mascotasDelClienteVacuna.find(
                                            (m) => m.id === mascotaVacunaSeleccionada,
                                          )?.nombre
                                        }
                                      </span>
                                    </span>
                                  </div>
                                  <label
                                    htmlFor="modal-vacunas"
                                    className="btn btn-sm bg-[#73B2D9] hover:bg-[#5a94b8] text-white border-none cursor-pointer"
                                  >
                                    <CirclePlus size={16} /> Agregar Vacuna
                                  </label>
                                </div>
                              )}
                            </div>

                            {/* Buscador, Checkbox y Botón en una línea */}
                            <div className="flex items-center gap-3 mb-3">
                              <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input
                                  type="text"
                                  placeholder="Buscar por tipo de vacuna, mascota o veterinario..."
                                  className="input input-bordered input-sm w-full pl-10"
                                  value={busquedaVacuna}
                                  onChange={(e) => setBusquedaVacuna(e.target.value)}
                                />
                              </div>

                              <div className="form-control">
                                <label className="label cursor-pointer gap-2 p-0">
                                  <input
                                    type="checkbox"
                                    className="checkbox checkbox-sm checkbox-primary"
                                    checked={mostrarVacunasInactivas}
                                    onChange={(e) =>
                                      setMostrarVacunasInactivas(e.target.checked)
                                    }
                                  />
                                  <span className="label-text whitespace-nowrap">
                                    Mostrar Inactivos
                                  </span>
                                </label>
                              </div>

                              {!mascotaVacunaSeleccionada && (
                                <BtnAgregar
                                  icon={<CirclePlus />}
                                  title="Vacuna"
                                  color="#73B2D9"
                                  modalName="modal-vacunas"
                                />
                              )}
                            </div>

                            {/* Botones de filtro */}
                            <div className="flex gap-2 flex-wrap mb-4">
                              <button
                                onClick={() => setFiltroTipoVacuna("Todos")}
                                className={`btn btn-xs ${filtroTipoVacuna === "Todos"
                                  ? "bg-[#30618C] hover:bg-[#254964] text-white border-[#30618C]"
                                  : "btn-ghost hover:bg-[#E3EFFB] text-[#30618C]"
                                  }`}
                              >
                                Todos
                              </button>
                              {tiposVacunasDisponibles.map((tipo) => (
                                <button
                                  key={tipo}
                                  onClick={() => setFiltroTipoVacuna(tipo)}
                                  className={`btn btn-xs ${filtroTipoVacuna === tipo
                                    ? "bg-[#30618C] hover:bg-[#254964] text-white border-[#30618C]"
                                    : "btn-ghost hover:bg-[#E3EFFB] text-[#30618C]"
                                    }`}
                                >
                                  {tipo}
                                </button>
                              ))}
                            </div>

                            {loadingVacunas ? (
                              <div className="flex justify-center items-center py-8">
                                <span className="loading loading-spinner loading-lg text-blue-500"></span>
                                <span className="ml-3 text-gray-600">
                                  Cargando vacunas...
                                </span>
                              </div>
                            ) : vacunasFiltradas.length === 0 ? (
                              <div className="text-center py-8 text-gray-500">
                                <Syringe className="mx-auto mb-3 text-gray-400" size={48} />
                                <p className="text-lg font-semibold">
                                  {busquedaVacuna || filtroTipoVacuna !== "Todos"
                                    ? "No se encontraron vacunas"
                                    : "No hay vacunas registradas"}
                                </p>
                                <p className="text-sm mt-2">
                                  {busquedaVacuna
                                    ? `No hay resultados para "${busquedaVacuna}"`
                                    : filtroTipoVacuna !== "Todos"
                                      ? `No hay vacunas de tipo "${filtroTipoVacuna}"`
                                      : "No hay vacunas para mostrar"}
                                </p>
                              </div>
                            ) : (
                              <div className="space-y-3">
                                {vacunasPaginadas.map((v) => (
                                  <div
                                    key={v.vacunaMascotaID}
                                    className="border-l-4 border-purple-500 pl-4 py-2 hover:bg-gray-50 transition-colors rounded-r"
                                  >
                                    <div className="flex justify-between items-start">
                                      <div className="flex-1">
                                        <p className="font-semibold text-[#263238]">
                                          {v.tipoVacunaNombre}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                          Mascota: {v.nombreMascota}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                          Aplicada:{" "}
                                          {new Date(v.fechaAplicacion).toLocaleDateString(
                                            "es-CR",
                                          )}
                                        </p>
                                        <p className="text-xs text-gray-500 mt-1">
                                          Próxima:{" "}
                                          {new Date(v.proximaAplicacion).toLocaleDateString(
                                            "es-CR",
                                          )}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                          {v.nombreEmpleado}
                                        </p>
                                      </div>
                                      <div className="flex gap-1 flex-shrink-0">
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleVerVacuna(v);
                                          }}
                                          className="btn btn-xs btn-ghost text-purple-600 hover:text-purple-800"
                                          title="Ver detalle"
                                          type="button"
                                        >
                                          <Eye size={16} />
                                        </button>
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleEditarVacuna(v);
                                          }}
                                          className="btn btn-xs btn-ghost text-blue-600 hover:text-blue-800"
                                          title="Editar vacuna"
                                          type="button"
                                        >
                                          <Edit size={16} />
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Paginación */}
                            <Pagination
                              currentPage={paginaVacunas}
                              totalPages={totalPaginasVacunas}
                              onPageChange={setPaginaVacunas}
                              canPreviousPage={paginaVacunas > 0}
                              canNextPage={paginaVacunas < totalPaginasVacunas - 1}
                            />
                          </div>
                        )}

                        {/* Tab Content: Alertas Generales */}
                        {tabActiva === "alertas" && (
                          <div>
                            {/* Filtros de cliente y mascota */}
                            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                              <div className="flex items-center gap-2 mb-3">
                                <AlertTriangle size={18} className="text-red-600" />
                                <span className="text-sm font-semibold text-red-700">
                                  Alertas de vacunas próximas a vencer o ya vencidas
                                </span>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <ComboBox
                                  value={
                                    clientesActivos.find(
                                      (c) => c.userID === clienteAlertaSeleccionado,
                                    )?.nombre || ""
                                  }
                                  onChange={(nombre) => {
                                    const cliente = clientesActivos.find(
                                      (c) => c.nombre === nombre,
                                    );
                                    setClienteAlertaSeleccionado(cliente?.userID || "");
                                  }}
                                  options={clientesActivos.map((c) => c.nombre)}
                                  placeholder="Filtrar por cliente..."
                                  label="Cliente (Dueño)"
                                  allowCustom={false}
                                />
                                <ComboBox
                                  value={
                                    mascotasDelClienteAlerta.find(
                                      (m) => m.id === mascotaAlertaSeleccionada,
                                    )?.nombre || ""
                                  }
                                  onChange={(nombre) => {
                                    const mascota = mascotasDelClienteAlerta.find(
                                      (m) => m.nombre === nombre,
                                    );
                                    setMascotaAlertaSeleccionada(mascota?.id || "");
                                  }}
                                  options={mascotasDelClienteAlerta.map((m) => m.nombre)}
                                  placeholder={
                                    clienteAlertaSeleccionado
                                      ? "Filtrar por mascota..."
                                      : "Primero seleccione un cliente"
                                  }
                                  label="Mascota"
                                  allowCustom={false}
                                  className={!clienteAlertaSeleccionado ? "opacity-50" : ""}
                                />
                              </div>
                            </div>

                            {/* Buscador y checkbox */}
                            <div className="flex items-center gap-3 mb-4">
                              <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input
                                  type="text"
                                  placeholder="Buscar por vacuna, mascota o veterinario..."
                                  className="input input-bordered input-sm w-full pl-10"
                                  value={busquedaAlerta}
                                  onChange={(e) => setBusquedaAlerta(e.target.value)}
                                />
                              </div>
                              <div className="form-control">
                                <label className="label cursor-pointer gap-2 p-0">
                                  <input
                                    type="checkbox"
                                    className="checkbox checkbox-sm checkbox-error"
                                    checked={mostrarAlertasVencidas}
                                    onChange={(e) =>
                                      setMostrarAlertasVencidas(e.target.checked)
                                    }
                                  />
                                  <span className="label-text whitespace-nowrap text-red-700 font-medium">
                                    Mostrar Vencidas
                                  </span>
                                </label>
                              </div>
                            </div>

                            {/* Lista de alertas */}
                            {loadingVacunas ? (
                              <div className="flex justify-center items-center py-8">
                                <span className="loading loading-spinner loading-lg text-red-500"></span>
                                <span className="ml-3 text-gray-600">
                                  Cargando alertas...
                                </span>
                              </div>
                            ) : alertasFiltradas.length === 0 ? (
                              <div className="text-center py-12 text-gray-500">
                                <Bell className="mx-auto mb-4 text-gray-300" size={64} />
                                <p className="text-lg font-semibold mb-2">
                                  {!mostrarAlertasVencidas
                                    ? "No hay alertas vigentes"
                                    : "No se encontraron alertas"}
                                </p>
                                <p className="text-sm">
                                  {!mostrarAlertasVencidas
                                    ? 'Todas las vacunas están al día. Active "Mostrar Vencidas" para ver el historial.'
                                    : busquedaAlerta
                                      ? `No hay resultados para "${busquedaAlerta}"`
                                      : "No hay alertas que coincidan con los filtros seleccionados"}
                                </p>
                              </div>
                            ) : (
                              <div className="space-y-3">
                                {alertasPaginadas.map((v) => {
                                  const mascota = mascotas.find(
                                    (m) => m.id === v.mascotaID,
                                  );
                                  const diasAbs = Math.abs(v.diasParaVencer);
                                  const esUrgente = !v.estaVencida && v.diasParaVencer <= 7;
                                  const esModerada =
                                    !v.estaVencida &&
                                    v.diasParaVencer > 7 &&
                                    v.diasParaVencer <= 30;

                                  const borderColor = v.estaVencida
                                    ? "border-red-600"
                                    : esUrgente
                                      ? "border-orange-500"
                                      : esModerada
                                        ? "border-yellow-500"
                                        : "border-blue-400";

                                  const badgeClass = v.estaVencida
                                    ? "badge-error"
                                    : esUrgente
                                      ? "bg-orange-500 text-white border-orange-500"
                                      : esModerada
                                        ? "badge-warning"
                                        : "badge-info";

                                  const badgeText = v.estaVencida
                                    ? `Vencida hace ${diasAbs} día${diasAbs !== 1 ? "s" : ""}`
                                    : esUrgente
                                      ? `Vence en ${v.diasParaVencer} día${v.diasParaVencer !== 1 ? "s" : ""}`
                                      : esModerada
                                        ? `Vence en ${v.diasParaVencer} días`
                                        : `Próxima: ${v.diasParaVencer} días`;

                                  return (
                                    <div
                                      key={v.vacunaMascotaID}
                                      className={`border-l-4 ${borderColor} pl-4 py-3 hover:bg-gray-50 transition-colors rounded-r shadow-sm`}
                                    >
                                      <div className="flex justify-between items-start gap-4">
                                        <div className="flex-1">
                                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                                            <span className="font-bold text-[#263238]">
                                              {v.nombreMascota}
                                            </span>
                                            {mascota && (
                                              <span className="text-xs text-gray-500">
                                                ({mascota.clienteNombre})
                                              </span>
                                            )}
                                            <span
                                              className={`badge badge-sm ${badgeClass} font-semibold`}
                                            >
                                              {badgeText}
                                            </span>
                                          </div>
                                          <p className="text-sm text-gray-700">
                                            <span className="font-semibold">Vacuna:</span>{" "}
                                            {v.tipoVacunaNombre}
                                          </p>
                                          <p className="text-sm text-gray-600">
                                            <span className="font-semibold">
                                              Próxima aplicación:
                                            </span>{" "}
                                            {new Date(
                                              v.proximaAplicacion,
                                            ).toLocaleDateString("es-CR")}
                                          </p>
                                          <p className="text-xs text-gray-500 mt-1">
                                            Aplicada:{" "}
                                            {new Date(v.fechaAplicacion).toLocaleDateString(
                                              "es-CR",
                                            )}{" "}
                                            — Dr. {v.nombreEmpleado}
                                          </p>
                                        </div>
                                        <div className="flex gap-1 flex-shrink-0">
                                          <button
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              handleVerVacuna(v);
                                            }}
                                            className="btn btn-xs btn-ghost text-purple-600 hover:text-purple-800"
                                            title="Ver detalle"
                                            type="button"
                                          >
                                            <Eye size={16} />
                                          </button>
                                          <button
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              handleEditarVacuna(v);
                                            }}
                                            className="btn btn-xs btn-ghost text-blue-600 hover:text-blue-800"
                                            title="Editar vacuna"
                                            type="button"
                                          >
                                            <Edit size={16} />
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            )}

                            {/* Paginación */}
                            <Pagination
                              currentPage={paginaAlertas}
                              totalPages={totalPaginasAlertas}
                              onPageChange={setPaginaAlertas}
                              canPreviousPage={paginaAlertas > 0}
                              canNextPage={paginaAlertas < totalPaginasAlertas - 1}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div >
                </>
              )
              :
              (
                <>
                  <div className='bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6'>
                    <div className='flex justify-between items-center'>
                      <h1 className='text-2xl font-bold py-4'>Especies</h1>
                      <BtnAgregar title='Agregar Especies' icon={<CirclePlus />} color='#73B2D9' modalName='modal-agregar-especie' />
                    </div>

                    <TableLayout<EspeciesResponse> columns={columnsEspecies(onEstado, onEdit)} data={dataEspecies} />
                  </div>
                  <div className='bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6'>
                    <div className='flex justify-between items-center'>
                      <h1 className='text-2xl font-bold py-4'>Razas</h1>
                      <BtnAgregar title='Agregar Razas' icon={<CirclePlus />} color='#73B2D9' modalName='modal-agregar-razas' />
                    </div>

                    <TableLayout<RazasResponse> columns={columnsRazas(onEstadoRaza, onEditRaza)} data={dataRazas} />
                  </div>
                </>
              )

          }

        </motion.div >
      </main >

      {/* Modales */}
      < ModalRegistrarMascota onGuardado={recargarMascotas} />
      <ModalEditarMascota
        mascota={seleccionada}
        onGuardado={recargarMascotas}
      />
      <ModalConfirmarEstado
        mascota={seleccionada}
        accion={accionEstado}
        onConfirmar={handleConfirmarEstado}
      />
      <ModalHistorialClinico
        mascotaId={mascotaParaHistorial?.id || ""}
        mascotaNombre={mascotaParaHistorial?.nombre || ""}
        onGuardado={recargarHistoriales}
        isOpen={modalHistorialAbierto}
        onClose={() => {
          setModalHistorialAbierto(false);
          setMascotaParaHistorial(null);
        }}
      />
      <ModalVacunas
        onSuccess={recargarVacunas}
        mascotaID={mascotaVacunaSeleccionada || undefined}
        nombreMascota={
          mascotasDelClienteVacuna.find(
            (m) => m.id === mascotaVacunaSeleccionada,
          )?.nombre
        }
      />
      <ModalEditarHistorial
        historial={historialParaEditar}
        onActualizado={handleHistorialActualizado}
      />
      <ModalConfirmarEliminarHistorial
        historial={historialParaEliminar}
        onConfirmar={confirmarEliminarHistorial}
      />
      <ModalDetalleHistorial
        historial={historialSeleccionado}
        historialesTodos={historiales}
        onActualizado={recargarHistoriales}
        onEditar={handleEditarHistorial}
        onEliminar={handleEliminarHistorial}
        rolUsuario={rolUsuario}
      />
      <ModalDetalleVacuna vacuna={vacunaSeleccionada} />
      <ModalEditarVacuna
        vacuna={vacunaParaEditar}
        onGuardado={recargarVacunas}
      />

      <ModalAgregarEspecie idModal='modal-agregar-especie' onSuccess={refetch} />
      <ModalEditarEspecie
      idModal="modal-editar-especie"
      especie={especieParaEditar}
      onSuccess={refetch}
    />

    <ModalAgregarRaza idModal='modal-agregar-razas' onSuccess={refetechRazas} />
    <ModalEditarRaza
      idModal="modal-editar-razas"
      raza={razaParaEditar}
      onSuccess={refetechRazas}
    />
    </div >
  );
});

Mascotas.displayName = "Mascotas";

export default Mascotas;
