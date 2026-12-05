
import { Building2, UserRound, LogOut, ShieldCheck } from "lucide-react";
import { Outlet } from "react-router-dom";

import MenuSuperior from "../componentes/MenuSuperior";
import "../estilos/Inicio.css";

import type { Usuario } from "../servicios/autenticacion";

interface InicioProps {
  usuario: Usuario;
  alCerrarSesion: () => void;
}

function Inicio({ usuario, alCerrarSesion }: InicioProps) {
  return (
    <div className="pagina-inicio">
      <header className="barra-sistema">
        <div className="empresa-info">
          <div className="empresa-logo">
            <Building2 size={24} />
          </div>

          <div className="empresa-texto">
            <h1>Smarty Market HN</h1>
            <span>Sistema de facturación</span>
          </div>
        </div>

        <div className="usuario-info">
          <div className="usuario-avatar">
            <UserRound size={21} />
          </div>

          <div className="usuario-datos">
            <span className="usuario-nombre">{usuario.nombre}</span>

            <span className="usuario-rol">
              <ShieldCheck size={13} />
              {usuario.rol === "administrador" ? "Administrador" : "Vendedor"}
            </span>
          </div>

          <div className="usuario-separador" />

          <button
            className="boton-cerrar-sesion"
            onClick={alCerrarSesion}
            title="Cerrar sesión"
            type="button"
          >
            <LogOut size={19} />
          </button>
        </div>
      </header>

      <MenuSuperior />

      <main className="contenido-principal">
        <Outlet />
      </main>
    </div>
  );
}

export default Inicio;
