// import "../src/global/styles/index.css";
import Dashboard from "./layouts/dashBoardLayout/Dashboard";
import Chatbot from "./global/components/Chatbot";
import { Route, Routes } from "react-router-dom";
import Login from "./modules/moduloLogin/Login";
import ClienteWeb from "./layouts/clienteLayout/ClienteWeb";

function App() {

  const role : number  = 1;



  return (
    <div className="">

      <Chatbot />
      <Routes>
        <Route path="/login" element={<Login />} />

        {
          role === 3 ? (
            <Route path="/*" element={<ClienteWeb />} />

          ) : (
            <Route path="/*" element={<Dashboard />} />
          )
        }

      </Routes>
    </div>
  );
}

export default App;
