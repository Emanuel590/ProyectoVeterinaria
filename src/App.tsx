// import "../src/global/styles/index.css";
import Dashboard from "./layouts/dashBoardLayout/Dashboard";
import Chatbot from "./global/components/Chatbot";
import { Route, Routes } from "react-router-dom";
import Login from "./modules/moduloLogin/Login";
import ClienteWeb from "./layouts/clienteLayout/ClienteWeb";
import Registro from "./modules/moduloRegistro/Registro";
import { role } from "./layouts/clienteLayout/Header/utils/isActive";
import { useAuth } from "./modules/moduloLogin/components/AuthContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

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

        {role === 3 || role === 0 ? (
          <Route path="/*" element={<ClienteWeb />} />
        ) : (
          <Route path="/*" element={<Dashboard />} />
        )}
      </Routes>

    </div>
  );
}

export default App;
