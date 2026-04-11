import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

import Inicio from "./pages/Inicio";
import Ubicacion from "./pages/Ubicacion";
import Temperatura from "./pages/Temperatura";
import Pulso from "./pages/Pulso";
import Configuracion from "./pages/Configuracion";
import Login from "./pages/Login";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LOGIN SIN PROTECCIÓN */}
        <Route path="/login" element={<Login />} />

        {/* TODO EL DASHBOARD PROTEGIDO */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <Layout>
                <Routes>
                  <Route path="/" element={<Inicio />} />
                  <Route path="/ubicacion" element={<Ubicacion />} />
                  <Route path="/temperatura" element={<Temperatura />} />
                  <Route path="/pulso" element={<Pulso />} />
                  <Route path="/configuracion" element={<Configuracion />} />
                </Routes>
              </Layout>
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}