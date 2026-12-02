
import { useEffect, useState } from "react";
import {
  obtenerInteligenciaInventario,
  type IInteligenciaInventario
} from "../servicios/analisis-inventario"
import "../estilos/analisis-inventario.css"
import TablaRecomendaciones from "../componentes/TablaRecomendaciones";

function InteligenciaInventario() {
  const [datos, setDatos] = useState<IInteligenciaInventario | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  async function cargarInteligencia() {
    try {
      setCargando(true);
      setError("");

      const resultado = await obtenerInteligenciaInventario();

      setDatos(resultado);
    } catch (error) {
      console.error("Error al cargar inteligencia de inventario:", error);
      setError("No fue posible obtener la inteligencia de inventario.");
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarInteligencia();
  }, []);

  if (cargando) {
    return (
      <div className="inteligencia-cargando">
        <p>Cargando inteligencia de inventario...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="inteligencia-error">
        <p>{error}</p>
        <button onClick={cargarInteligencia}>
          Reintentar
        </button>
      </div>
    );
  }

  if (!datos) return null;

  const { resumen, periodo_pronosticado } = datos;

  return (
    <div className="inteligencia-contenedor">

      <div className="inteligencia-encabezado">
        <div>
          <h2>Inteligencia de Inventario</h2>
          <p>
            Análisis y pronóstico de demanda para el periodo{" "}
            <strong>{periodo_pronosticado}</strong>
          </p>
        </div>

        <button
          className="inteligencia-btn-actualizar"
          onClick={cargarInteligencia}
        >
          Actualizar datos
        </button>
      </div>

      <div className="inteligencia-indicadores">

        <div className="indicador-card">
          <span>Productos analizados</span>
          <h3>{resumen.total_productos}</h3>
          <p>Productos registrados</p>
        </div>

        <div className="indicador-card">
          <span>Demanda estimada</span>
          <h3>{resumen.demanda_total_estimada.toFixed(2)}</h3>
          <p>Unidades pronosticadas</p>
        </div>

        <div className="indicador-card indicador-alerta">
          <span>Por reabastecer</span>
          <h3>{resumen.productos_reabastecer}</h3>
          <p>Productos que necesitan atención</p>
        </div>

        <div className="indicador-card">
          <span>Unidades por reponer</span>
          <h3>{resumen.unidades_reponer}</h3>
          <p>Unidades sugeridas</p>
        </div>

      </div>
      <TablaRecomendaciones productos={datos.productos} />

    </div>
  );
}

export default InteligenciaInventario;
