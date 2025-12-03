import { Route, Routes } from "react-router-dom"
import Sidebar from "./sideBar/Sidebar"
import Inicio from "../../modules/moduloInicio/Inicio"
import Clientes from "../../modules/moduloClientes/Clientes"



const Dashboard = () => {
  return (
    <>
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        <Routes>
          <Route path='/inicio' element={<Inicio />} />
          <Route path='/clientes' element={<Clientes />} />
        </Routes>
      </div>
    </>
  )
}

export default Dashboard
