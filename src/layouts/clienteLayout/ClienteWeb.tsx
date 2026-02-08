import CampanasCastracion from '../../modules/moduloCampanaCastracion/CampanasCastracion'
import AgendarCitas from '../../modules/moduloCitas/AgendarCitas'
import CatalogoServicios from '../../modules/moduloServicios/CatalogoServicios'
import MisCitas from '../../modules/moduloServicios/MisCitas'
import InicioCliente from '../../modules/moduloInicio/InicioCliente'
import Login from '../../modules/moduloLogin/Login'
import Header from './Header/Header'
import { Route, Routes, Navigate } from 'react-router-dom'
import { isActive } from './Header/utils/isActive'
import Profile from '../../modules/moduloProfile/Profile'
import { Bounce, ToastContainer } from 'react-toastify'

const ClienteWeb = () => {


  return (
    <>
      <div className="flex-1 overflow-auto relative z-10">
        <Header />
      </div>

      <Routes>
        <Route path="/" element={<InicioCliente />} />
        <Route path="/perfil" element={<Profile />} />
        <Route path="/servicios" element={<CatalogoServicios />} />
        <Route path="/mis-citas" element={<MisCitas />} />
        <Route
          path="/campanas-castracion"
          element={<CampanasCastracion />}
        />

        <Route
          path="/agendar-citas"
          element={
            isActive ? (
              <AgendarCitas />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route path="/login" element={<Login />} />
      </Routes>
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
        transition={Bounce} />
    </>
  )
}

export default ClienteWeb
