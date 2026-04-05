import { motion } from "framer-motion";
import Header from "../../layouts/dashBoardLayout/Header/Header";
import Cards from "../../layouts/dashBoardLayout/cards/Cards";
import TableLayout from "../../layouts/dashBoardLayout/table/tableLayout";
import {
  CirclePlus,
  PackageOpen,
  PackagePlus,
  PackageX,
  Search,
} from "lucide-react";
import BtnAgregar from "../../global/components/BTN/BtnAgregar";
import ModalEditar from "./components/ModalEditar";
import ModalAgregar from "./components/ModalAgregar";
import ModalAgregarCategoria from "./components/ModalAgregarCategoria";
import ModalEditarCategoria from "./components/ModalEditarCategoria";
import type { InventarioInfo } from "./types/inventarioType";
import type { CategoriaInfo } from "./types/categoriaType";
import { columnsCategoria, columnsInventario } from "./utils/tableInfo";
import { useFetch } from "../../global/hooks/useFetch";
import { useState } from "react";
import { toast } from "react-toastify";
import {
  EditarEstadoInventarioService,
  EditarEstadoCategoriaService,
  EliminarInventarioService,
} from "./services/inventario.service";

const Inventario = () => {
  const { data: inventario, refetch: refetchInventario } =
    useFetch<InventarioInfo[]>("Inventario");
  const { data: categorias, refetch: refetchCategorias } = useFetch<
    CategoriaInfo[]
  >("Inventario/Categorias");

  const [inventarioEditar, setInventarioEditar] = useState<string>("");
  const [categoriaEditar, setCategoriaEditar] = useState<number>(0);
  const [busquedaInventario, setBusquedaInventario] = useState("");
  const [busquedaCategoria, setBusquedaCategoria] = useState("");

  const lista = inventario ?? [];
  const activos = lista.filter((x) => x.estado === "Activo").length;
  const inactivos = lista.filter((x) => x.estado === "Inactivo").length;

  const listaFiltrada = busquedaInventario.trim()
    ? lista.filter((x) => {
        const q = busquedaInventario.toLowerCase();
        return (
          x.nombre?.toLowerCase().includes(q) ||
          x.nombreCategoria?.toLowerCase().includes(q) ||
          x.descripcion?.toLowerCase().includes(q)
        );
      })
    : lista;

  const categoriasFiltradas = busquedaCategoria.trim()
    ? (categorias ?? []).filter((c) =>
        c.nombre?.toLowerCase().includes(busquedaCategoria.toLowerCase()),
      )
    : (categorias ?? []);

  const onEditInventario = (id: string) => {
    setInventarioEditar(id);
    setTimeout(() => {
      const modal = document.getElementById(
        "EditarInventario",
      ) as HTMLInputElement | null;
      if (modal) modal.checked = true;
    }, 0);
  };

  const onEstadoInventario = async (id: string, estadoActual: number) => {
    const nuevoEstadoID = estadoActual === 1 ? 2 : 1;
    try {
      await EditarEstadoInventarioService(id, { estadoID: nuevoEstadoID });
      toast.success("Estado del producto actualizado");
      refetchInventario();
    } catch {
      toast.error("No se pudo actualizar el estado");
    }
  };

  const onEditCategoria = (id: number) => {
    setCategoriaEditar(id);
    setTimeout(() => {
      const modal = document.getElementById(
        "EditarCategoria",
      ) as HTMLInputElement | null;
      if (modal) modal.checked = true;
    }, 0);
  };

  const onEstadoCategoria = async (id: number, estadoActual: number) => {
    const nuevoEstadoID = estadoActual === 1 ? 2 : 1;
    try {
      await EditarEstadoCategoriaService(id, { estadoID: nuevoEstadoID });
      toast.success("Estado de categoría actualizado");
      refetchCategorias();
    } catch (err: unknown) {
      const axiosErr = err as {
        response?: { status?: number; data?: { message?: string } };
      };
      if (axiosErr?.response?.status === 409) {
        toast.error(
          axiosErr.response.data?.message ??
            "No se puede desactivar: la categoría tiene productos activos.",
        );
      } else {
        toast.error("No se pudo actualizar el estado de la categoría");
      }
    }
  };

  const onEliminarInventario = async (id: string, nombre: string) => {
    if (!window.confirm(`¿Está seguro de eliminar el producto "${nombre}"?`))
      return;
    try {
      await EliminarInventarioService(id);
      toast.success("Producto eliminado correctamente");
      refetchInventario();
    } catch {
      toast.error("No se pudo eliminar el producto");
    }
  };

  const cards = [
    {
      nombre: "Total Productos",
      icon: PackagePlus,
      color: "#27F5D3",
      valor: lista.length,
    },
    { nombre: "Activos", icon: PackageOpen, color: "#73B2D9", valor: activos },
    { nombre: "Inactivos", icon: PackageX, color: "#F52727", valor: inactivos },
    {
      nombre: "Categorías",
      icon: PackagePlus,
      color: "#F5F527",
      valor: (categorias ?? []).length,
    },
  ];

  return (
    <div className="flex-1 overflow-auto relative z-10">
      <Header title="Inventario" />

      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8">
        <div className="mb-6">
          <h1 className="font-bold tracking-tight text-[#263238] sm:text-3xl">
            Panel de Inventario - Drs. Villalobos
          </h1>
        </div>
        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {cards.map((item) => (
            <Cards
              key={item.nombre}
              nombre={item.nombre}
              icon={item.icon}
              color={item.color}
              valor={item.valor}
            />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6 mb-6">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold py-4">Inventario</h1>
              <BtnAgregar
                title="Agregar Producto"
                icon={<CirclePlus />}
                color="#73B2D9"
                modalName="AgregarInventario"
              />
            </div>
            <div className="relative flex-1 mb-4">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4"
                aria-hidden="true"
              />
              <input
                type="text"
                placeholder="Buscar por nombre, categoría o descripción..."
                className="input input-bordered input-sm w-full pl-10"
                value={busquedaInventario}
                onChange={(e) => setBusquedaInventario(e.target.value)}
              />
            </div>
            <TableLayout<InventarioInfo>
              data={listaFiltrada}
              columns={columnsInventario(
                onEstadoInventario,
                onEditInventario,
                onEliminarInventario,
              )}
              pageSizeInicial={10}
            />
          </div>

          <div className="bg-white bg-opacity-50 backdrop-blur-md overflow-hidden shadow-lg rounded-xl p-6">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold py-4">
                Categorías de Inventario
              </h1>
              <BtnAgregar
                title="Agregar Categoría"
                icon={<CirclePlus />}
                color="#73B2D9"
                modalName="AgregarCategoria"
              />
            </div>
            <div className="relative flex-1 mb-4">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4"
                aria-hidden="true"
              />
              <input
                type="text"
                placeholder="Buscar por nombre..."
                className="input input-bordered input-sm w-full pl-10"
                value={busquedaCategoria}
                onChange={(e) => setBusquedaCategoria(e.target.value)}
              />
            </div>
            <TableLayout<CategoriaInfo>
              data={categoriasFiltradas}
              columns={columnsCategoria(onEstadoCategoria, onEditCategoria)}
              pageSizeInicial={10}
            />
          </div>
        </motion.div>
      </main>

      <ModalAgregar idModal="AgregarInventario" onSuccess={refetchInventario} />
      <ModalEditar
        idModal="EditarInventario"
        onSuccess={refetchInventario}
        inventarioID={inventarioEditar}
      />
      <ModalAgregarCategoria
        idModal="AgregarCategoria"
        onSuccess={refetchCategorias}
      />
      <ModalEditarCategoria
        idModal="EditarCategoria"
        onSuccess={refetchCategorias}
        categoriaID={categoriaEditar}
      />
    </div>
  );
};

export default Inventario;
