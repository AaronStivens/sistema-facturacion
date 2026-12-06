
import { obtenerHistorialVentas } from "./preparacion-datos";
import { generarPronosticoDemanda } from "./pronostico-demanda";
import { obtenerExistenciasProductos } from "./consulta-inventario";
import { generarRecomendaciones } from "./recomendacion-inventario";

export async function obtenerInteligenciaInventario() {

  // Obtener historial de ventas
  const historial = await obtenerHistorialVentas();

  // Generar pronóstico de demanda
  const pronosticos = generarPronosticoDemanda(historial);

  // Consultar existencias actuales
  const existencias = await obtenerExistenciasProductos();

  // Generar recomendaciones de inventario
  const recomendaciones = generarRecomendaciones(pronosticos, existencias);

  // Obtener periodo pronosticado
  const periodoPronosticado =
    pronosticos[0]?.periodo_pronosticado ?? null;

  // Calcular indicadores generales
  const resumen = {
    total_productos: recomendaciones.length,

    productos_reabastecer: recomendaciones.filter(
      (producto) => producto.estado_inventario === "Reabastecer",
    ).length,

    productos_suficientes: recomendaciones.filter(
      (producto) => producto.estado_inventario === "Suficiente",
    ).length,

    productos_sin_demanda: recomendaciones.filter(
      (producto) => producto.estado_inventario === "Sin demanda",
    ).length,

    unidades_reponer: recomendaciones.reduce(
      (total, producto) => total + producto.cantidad_reponer,
      0,
    ),

    demanda_total_estimada: recomendaciones.reduce(
      (total, producto) => total + producto.demanda_estimada,
      0,
    ),
  };

  return {
    periodo_pronosticado: periodoPronosticado,
    resumen,
    productos: recomendaciones,
  };
}
