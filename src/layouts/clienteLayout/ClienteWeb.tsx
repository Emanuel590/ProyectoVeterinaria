import CampanasCastracion from '../../modules/moduloCampanaCastracion/CampanasCastracion'
import AgendarCitas from '../../modules/moduloCitas/AgendarCitas'
import CatalogoServicios from '../../modules/moduloServicios/CatalogoServicios'
import MisCitas from '../../modules/moduloServicios/MisCitas'
import InicioCliente from '../../modules/moduloInicio/InicioCliente'
import Login from '../../modules/moduloLogin/Login'
import Header from './Header/Header'
import { Route, Routes, Navigate } from 'react-router-dom'
import Profile from '../../modules/moduloProfile/Profile'
import { Bounce, ToastContainer } from 'react-toastify'
import { useAuth } from '../../modules/moduloLogin/components/AuthContext'
import PieLegal from '../../modules/moduloLegal/components/PieLegal'

const ClienteWeb = () => {

  const { usuario } = useAuth();

  const role = usuario?.roleID ?? 0;


  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<InicioCliente />} />
        <Route path="/perfil" element={<Profile />} />
        {role === 3  ? (
          <Route path="/servicios" element={<CatalogoServicios />} />
        ) : (
          <Route path="/servicios" element={<Navigate to="/login" replace />} />
        )}
        {role === 3 ? (
          <Route path="/mis-citas" element={<MisCitas />} />
        ) : (
          <Route path="/mis-citas" element={<Navigate to="/login" replace />} />
        )}
        <Route
          path="/campanas-castracion"
          element={<CampanasCastracion />}
        />

        <Route
          path="/agendar-citas"
          element={
            role ===  3 ? (
              <AgendarCitas />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route path="/login" element={<Login />} />
      </Routes>
      <PieLegal />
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
