
import { useState } from "react";
import Inicio from "./paginas/Inicio";
import Login from "./componentes/login";
import type { Usuario } from "./servicios/autenticacion";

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

    return usuario ? (
        <Inicio
            usuario={usuario}
            alCerrarSesion={cerrarSesion}
        />
    ) : (
        <Login alIniciarSesion={manejarInicioSesion} />
    );
}

export default App;
