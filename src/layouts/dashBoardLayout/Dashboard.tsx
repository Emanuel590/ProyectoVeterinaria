import { Route, Routes } from "react-router-dom";
import Sidebar from "./sideBar/Sidebar";
import Inicio from "../../modules/moduloInicio/Inicio";
import Empleados from "../../modules/moduloEmpleados/Empleados";
import Finanzas from "../../modules/moduloFinanzas/Finanzas";
import Citas from "../../modules/moduloCitas/Citas";
import Clientes from "../../modules/moduloClientes/Clientes";
import Inventario from "../../modules/moduloInventario/Inventario";
import Mascotas from "../../modules/moduloMascotas/Mascotas";
import Profile from "../../modules/moduloProfile/Profile";
import Expediente from "../../modules/moduloExpediente/Expediente";
import BotAnalytics from "../../modules/moduloBotAnalytics/BotAnalytics";
import { Bounce, ToastContainer } from "react-toastify";

const Dashboard = () => {
  return (
    <>
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/empleados" element={<Empleados />} />
          <Route path="/mascotas" element={<Mascotas />} />
          <Route path="/expediente" element={<Expediente />} />
          <Route path="/citas" element={<Citas />} />
          <Route path="/inventario" element={<Inventario />} />
          <Route path="/finanzas" element={<Finanzas />} />
          <Route path="/perfil" element={<Profile />} />
          <Route path="/bot-analytics" element={<BotAnalytics />} />
        </Routes>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </>
  );
};

export default Dashboard;
