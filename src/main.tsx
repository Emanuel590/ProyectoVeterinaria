import { createRoot } from "react-dom/client";
import "../src/global/styles/index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./modules/moduloLogin/components/AuthContext.tsx";
import { activarAutenticacionApi } from "./global/services/autenticacionApi";

activarAutenticacionApi();

createRoot(document.getElementById("root")!).render(
  <>
    <AuthProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AuthProvider>
  </>
);
