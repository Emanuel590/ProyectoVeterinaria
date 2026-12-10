// import "../src/global/styles/index.css";
import Dashboard from "./layouts/dashBoardLayout/Dashboard";
import Chatbot from "./global/components/Chatbot";
import { Route, Routes } from "react-router-dom";
import Login from "./modules/moduloLogin/Login";
import ClienteWeb from "./layouts/clienteLayout/ClienteWeb";
import Registro from "./modules/moduloRegistro/Registro";
import { useAuth } from "./modules/moduloLogin/components/AuthContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Terminos from "./modules/moduloLegal/Terminos";
import PoliticaCookies from "./modules/moduloLegal/PoliticaCookies";
import AvisoCookies from "./modules/moduloLegal/components/AvisoCookies";
import RecuperarContrasena from "./modules/moduloLogin/RecuperarContrasena";


function App() {
  const { usuario } = useAuth();

  const role = usuario?.roleID ?? 0;


  return (
    <div className="">
      <Chatbot />
      <ToastContainer
        position="top-right"
        autoClose={3500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss={false}
        draggable
        pauseOnHover
        theme="colored"
        style={{ zIndex: 99999 }}
      />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/recuperar-contrasena" element={<RecuperarContrasena />} />
        {/* Páginas legales: abiertas para todos, con o sin sesión */}
        <Route path="/terminos" element={<Terminos />} />
        <Route path="/cookies" element={<PoliticaCookies />} />

        {role === 3 || role === 0 ? (
          <Route path="/*" element={<ClienteWeb />} />
        ) : (
          <Route path="/*" element={<Dashboard />} />
        )}
      </Routes>
      <AvisoCookies />
    </div>
  );
}

export default App;
