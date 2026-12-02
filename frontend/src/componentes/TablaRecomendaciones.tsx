import { useState } from "react";
import type { IProductoInteligencia } from "../servicios/analisis-inventario";

interface TablaRecomendacionesProps {
  productos: IProductoInteligencia[];
}

function TablaRecomendaciones({ productos }: TablaRecomendacionesProps) {
  const [filtro, setFiltro] = useState("Todos");

  const productosFiltrados = productos.filter((producto) => {
    if (filtro === "Todos") return true;

    return producto.estado_inventario === filtro;
  });

  return (
    <section className="recomendaciones-contenedor">
      <div className="recomendaciones-encabezado">
        <div>
          <h3>Recomendaciones de inventario</h3>
          <p>Productos y cantidades sugeridas para el próximo periodo.</p>
        </div>

        <select
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="recomendaciones-filtro"
        >
          <option value="Todos">Todos los productos</option>
          <option value="Reabastecer">Reabastecer</option>
          <option value="Suficiente">Inventario suficiente</option>
          <option value="Sin demanda">Sin demanda</option>
        </select>
      </div>

      <div className="recomendaciones-tabla-contenedor">
        <table className="recomendaciones-tabla">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Demanda estimada</th>
              <th>Existencia actual</th>
              <th>Stock seguridad</th>
              <th>Stock objetivo</th>
              <th>Reponer</th>
              <th>Estado</th>
            </tr>
          </thead>

          <tbody>
            {productosFiltrados.length > 0 ? (
              productosFiltrados.map((producto) => (
                <tr key={producto.id_producto}>
                  <td>{producto.producto}</td>

                  <td>{producto.demanda_estimada.toFixed(2)}</td>

                  <td>{producto.existencia_actual}</td>

                  <td>{producto.stock_seguridad}</td>

                  <td>{producto.stock_objetivo}</td>

                  <td>
                    <strong
                      className={
                        producto.cantidad_reponer > 0
                          ? "recomendaciones-cantidad-alerta"
                          : ""
                      }
                    >
                      {producto.cantidad_reponer}
                    </strong>
                  </td>

                  <td>
                    <span
                      className={`recomendaciones-estado ${
                        producto.estado_inventario === "Reabastecer"
                          ? "estado-reabastecer"
                          : producto.estado_inventario === "Suficiente"
                            ? "estado-suficiente"
                            : "estado-sin-demanda"
                      }`}
                    >
                      {producto.estado_inventario}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="recomendaciones-vacias">
                  No hay productos para este filtro.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="recomendaciones-pie">
        Mostrando {productosFiltrados.length} de {productos.length} productos
      </div>
    </section>
  );
}

export default TablaRecomendaciones;
