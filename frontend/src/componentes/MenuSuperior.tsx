
import {
  Users,
  FileText,
  Package,
  BrainCircuit
} from "lucide-react";

import { NavLink } from "react-router-dom";
import "../estilos/MenuSuperior.css";

function MenuSuperior() {
  const opciones = [
    { nombre: "Clientes", ruta: "/clientes", Icono: Users },
    { nombre: "Facturas", ruta: "/facturas", Icono: FileText },
    { nombre: "Inventario", ruta: "/inventario", Icono: Package },
    {
      nombre: "Inteligencia de Inventario",
      ruta: "/analisis-inventario",
      Icono: BrainCircuit
    },
  ];

  return (
    <nav className="menu-superior">
      <div className="menu-superior-contenedor">
        {opciones.map((opcion) => {
          const Icono = opcion.Icono;

          return (
            <NavLink
              key={opcion.ruta}
              to={opcion.ruta}
              className={({ isActive }) =>
                `menu-opcion ${isActive ? "activa" : ""}`
              }
            >
              <span className="menu-icono">
                <Icono size={20} strokeWidth={1.9} />
              </span>

              <span className="menu-texto">{opcion.nombre}</span>

              <span className="indicador-activo" />
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

export default MenuSuperior;
