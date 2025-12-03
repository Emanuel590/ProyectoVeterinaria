import { Route, Routes } from "react-router-dom";
import Sidebar from "./sideBar/Sidebar";
import Inicio from "../../modules/moduloInicio/Inicio";
import Empleados from "../../modules/moduloEmpleados/Empleados";

const Dashboard = () => {
  return (
    <>
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        <Routes>
          <Route path="/inicio" element={<Inicio />} />
          <Route path="/empleados" element={<Empleados />} />
        </Routes>
      </div>
    </>
  );
};

export default Dashboard;
