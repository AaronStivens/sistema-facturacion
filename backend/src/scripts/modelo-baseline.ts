import {
  obtenerHistorialVentas,
  prepararDatosModelo,
  separarDatos,
} from "../analisis-inventario/preparacion-datos";

import { calcularMetricas } from "../analisis-inventario/evaluacion-modelo";
import { predecirBaseline } from "../analisis-inventario/modelo-baseline";

async function main() {
  // 1. Obtener historial desde MySQL
  const historial = await obtenerHistorialVentas();

  // 2. Preparar variables predictivas
  const datos = prepararDatosModelo(historial);

  // 3. Separar entrenamiento y evaluación
  const conjunto = separarDatos(datos);

  // 4. Aplicar baseline sobre los datos de evaluación
  const resultados = predecirBaseline(conjunto.evaluacion);

  console.log("===== RESULTADOS BASELINE =====");

  console.log("Predicciones generadas:", resultados.length);

  console.log("\nPrimeras 5 predicciones:");

  console.table(resultados.slice(0, 5));

  console.log("\nÚltimas 5 predicciones:");

  console.table(resultados.slice(-5));

  const metricas = calcularMetricas(resultados);

  console.log("\n===== MÉTRICAS DEL BASELINE =====");
  console.log("MAE:", metricas.mae);
  console.log("RMSE:", metricas.rmse);
}

main().catch((error) => {
  console.error("Error ejecutando baseline:", error);
  process.exit(1);
});
