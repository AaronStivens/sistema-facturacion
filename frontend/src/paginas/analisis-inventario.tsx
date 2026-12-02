
import { useEffect, useState } from "react";

import {
  obtenerInteligenciaInventario,
  type IInteligenciaInventario
} from "../servicios/analisis-inventario";

import {
  obtenerAnalisisVentas,
  type IVentaMensual
} from "../servicios/analisisVentas";

import TablaRecomendaciones from "../componentes/TablaRecomendaciones";
import GraficaVentasMensuales from "../componentes/GraficaVentasMensuales";

import "../estilos/analisis-inventario.css";

function InteligenciaInventario() {
  const [datos, setDatos] = useState<IInteligenciaInventario | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [ventasMensuales, setVentasMensuales] = useState<IVentaMensual[]>([]);
  const [cargandoVentas, setCargandoVentas] = useState(true);
  const [errorVentas, setErrorVentas] = useState("");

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
  
  async function cargarVentasMensuales() {
    try {
      setCargandoVentas(true);
      setErrorVentas("");

      const resultado = await obtenerAnalisisVentas();

      setVentasMensuales(resultado);
    } catch (error) {
      console.error("Error al cargar las ventas mensuales:", error);
      setErrorVentas("No fue posible obtener el análisis mensual de ventas.");
    } finally {
      setCargandoVentas(false);
    }
  }
  
  useEffect(() => {
    cargarInteligencia();
    cargarVentasMensuales();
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
          <h2>Analisis del inventario</h2>
          <p>
            Análisis y pronóstico de demanda para el periodo{" "}
            <strong>{periodo_pronosticado}</strong>
          </p>
        </div>

        <button
          className="inteligencia-btn-actualizar"
          onClick={() => {
            cargarInteligencia();
            cargarVentasMensuales();
          }}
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

      {/* Gráfica de ventas mensuales */}
      {cargandoVentas ? (
        <div className="inteligencia-cargando">
          <p>Cargando análisis de ventas...</p>
        </div>
      ) : errorVentas ? (
        <div className="inteligencia-error">
          <p>{errorVentas}</p>
          <button onClick={cargarVentasMensuales}>
            Reintentar
          </button>
        </div>
      ) : (
        <GraficaVentasMensuales ventas={ventasMensuales} />
      )}

      {/* Tabla de recomendaciones */}
      <TablaRecomendaciones productos={datos.productos} />

    </div>
  );
}

export default InteligenciaInventario;
