import { obtenerHistorialVentas } from "../analisis-inventario/preparacion-datos";

import { generarPronosticoDemanda } from "../analisis-inventario/pronostico-demanda";

import { obtenerExistenciasProductos } from "../analisis-inventario/consulta-inventario";

import { generarRecomendaciones } from "../analisis-inventario/recomendacion-inventario";

async function main() {

  //Obtener historial de ventas
  const historial = await obtenerHistorialVentas();

  //Generar pronósticos
  const pronosticos = generarPronosticoDemanda(historial);

  //Consultar existencias actuales
  const existencias = await obtenerExistenciasProductos();

  //Generar recomendaciones
  const recomendaciones = generarRecomendaciones(pronosticos, existencias);

  //Mostrar resultados
  console.log("===== RECOMENDACIONES DE INVENTARIO =====");

  console.log("Productos analizados:", recomendaciones.length);

  console.table(
    recomendaciones.map((producto) => ({
      id_producto: producto.id_producto,
      producto: producto.producto,
      demanda_estimada: producto.demanda_estimada,
      existencia_actual: producto.existencia_actual,
      cantidad_reponer: producto.cantidad_reponer,
      estado: producto.estado_inventario,
    })),
  );

  // 6. Resumen de recomendaciones
  const productosReabastecer = recomendaciones.filter(
    (producto) => producto.estado_inventario === "Reabastecer",
  );

  const productosSuficientes = recomendaciones.filter(
    (producto) => producto.estado_inventario === "Suficiente",
  );

  const productosSinDemanda = recomendaciones.filter(
    (producto) => producto.estado_inventario === "Sin demanda",
  );

  const totalReponer = recomendaciones.reduce(
    (total, producto) => total + producto.cantidad_reponer,
    0,
  );

  console.log("\n===== RESUMEN =====");
  console.log("Productos por reabastecer:", productosReabastecer.length);
  console.log(
    "Productos con inventario suficiente:",
    productosSuficientes.length,
  );
  console.log("Productos sin demanda estimada:", productosSinDemanda.length);
  console.log("Unidades sugeridas para reponer:", totalReponer);

  console.log("\nProductos que necesitan reabastecimiento:");

  console.table(
    productosReabastecer.map((producto) => ({
      producto: producto.producto,
      demanda: producto.demanda_estimada,
      existencia: producto.existencia_actual,
      reponer: producto.cantidad_reponer,
    })),
  );
}

main().catch((error) => {
  console.error("Error generando recomendaciones:", error);
  process.exit(1);
});
