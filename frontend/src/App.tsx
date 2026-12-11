import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Inicio from "./paginas/Inicio";
import Login from "./componentes/login";
import Inventario from "./paginas/Inventario";
import Clientes from "./componentes/Clientes";
import Facturas from "./componentes/facturas";
import InteligenciaInventario from "./paginas/analisis-inventario";
import NoEncontrado from "./paginas/NoEncontrado";

import type { Usuario } from "./servicios/autenticacion";
function Presentacion() {
  return (
    <iframe
      src="/presentacion.html"
      title="Presentación del Sistema de Facturación"
      style={{
        width: "100%",
        height: "100vh",
        border: "none",
        display: "block",
      }}
    />
  );
}

function App() {
  const [usuario, setUsuario] = useState<Usuario | null>(() => {
    const tokenGuardado = localStorage.getItem("token");
    const usuarioGuardado = localStorage.getItem("usuario");

    if (!tokenGuardado || !usuarioGuardado) {
      return null;
    }

    try {
      return JSON.parse(usuarioGuardado) as Usuario;
    } catch {
      localStorage.removeItem("token");
      localStorage.removeItem("usuario");
      return null;
    }
  });

  const manejarInicioSesion = (usuarioAutenticado: Usuario) => {
    setUsuario(usuarioAutenticado);
  };

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    setUsuario(null);
  };

  return (
    <BrowserRouter>    
      <Routes>
        <Route path="/presentacion" element={<Presentacion />} />
        {/* Ruta de inicio de sesión */}
        <Route
          path="/login"
          element={
            usuario ? (
              <Navigate to="/clientes" replace />
            ) : (
              <Login alIniciarSesion={manejarInicioSesion} />
            )
          }
        />

        {/* Rutas privadas con encabezado y menú compartidos */}
        <Route
          path="/"
          element={
            usuario ? (
              <Inicio usuario={usuario} alCerrarSesion={cerrarSesion} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        >
          <Route index element={<Navigate to="/clientes" replace />} />

          <Route path="inicio" element={<Navigate to="/clientes" replace />} />

          <Route
            path="clientes"
            element={<Clientes usuario={usuario!} />}
          />
          <Route
              path="facturas"
              element={<Facturas usuario={usuario!} />}
          />
          <Route
            path="inventario"
            element={<Inventario usuario={usuario!} />}
          />
          <Route
            path="analisis-inventario"
            element={<InteligenciaInventario />}
          />
        </Route>

        {/* Cualquier ruta desconocida */}
        <Route
          path="*"
          element={<NoEncontrado autenticado={Boolean(usuario)} />}
        />
      </Routes>    
    </BrowserRouter>
  );
}


export default App;
