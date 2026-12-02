
import {
  Users,
  FileText,
  Package,
  ChartNoAxesCombined
} from "lucide-react";

import "../estilos/MenuSuperior.css";

interface MenuSuperiorProps {
  opcionActiva: string;
  cambiarOpcion: (opcion: string) => void;
}

function MenuSuperior({ opcionActiva, cambiarOpcion }: MenuSuperiorProps) {
  const opciones = [
    { nombre: "Clientes", Icono: Users },
    { nombre: "Facturas", Icono: FileText },
    { nombre: "Inventario", Icono: Package },
    { nombre: "Reporte venta", Icono: ChartNoAxesCombined }
  ];

  return (
    <nav className="menu-superior">
      <div className="menu-superior-contenedor">
        {opciones.map((opcion) => {
          const Icono = opcion.Icono;
          const activa = opcionActiva === opcion.nombre;

          return (
            <button
              key={opcion.nombre}
              type="button"
              className={`menu-opcion ${activa ? "activa" : ""}`}
              onClick={() => cambiarOpcion(opcion.nombre)}
              aria-current={activa ? "page" : undefined}
            >
              <span className="menu-icono">
                <Icono size={20} strokeWidth={1.9} />
              </span>

              <span className="menu-texto">
                {opcion.nombre}
              </span>

              <span className="indicador-activo" />
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default MenuSuperior;
