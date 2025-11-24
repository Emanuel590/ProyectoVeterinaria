import { Route, Routes } from "react-router-dom"
import Sidebar from "./sideBar/Sidebar"
import Inicio from "../../modules/moduloInicio/Inicio"



const Dashboard = () => {
  return (
    <>
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        <Routes>
          <Route path='/inicio' element={<Inicio />} />
        </Routes>
      </div>
    </>
  )
}

export default Dashboard
