import { Route, Routes } from "react-router-dom";
import Sidebar from "./sideBar/Sidebar";
import Inicio from "../../modules/moduloInicio/Inicio";
import Empleados from "../../modules/moduloEmpleados/Empleados";
import Finanzas from "../../modules/moduloFinanzas/Finanzas";
import Citas from "../../modules/moduloCitas/Citas";
import Clientes from "../../modules/moduloClientes/Clientes";
import Inventario from "../../modules/moduloInventario/Inventario";
import Mascotas from "../../modules/moduloMascotas/Mascotas";

const Dashboard = () => {
  return (
    <>
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        <Routes>
          <Route path="/inicio" element={<Inicio />} />
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/empleados" element={<Empleados />} />
          <Route path="/mascotas" element={<Mascotas />} />
          <Route path="/citas" element={<Citas />} />
          <Route path="/inventario" element={<Inventario />} />
          <Route path="/finanzas" element={<Finanzas />} />
        </Routes>
      </div>
    </>
  );
};

export default Dashboard;
