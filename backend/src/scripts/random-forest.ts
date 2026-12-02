import {
  obtenerHistorialVentas,
  prepararDatosModelo,
  separarDatos,
} from "../analisis-inventario/preparacion-datos";

import { entrenarRandomForest } from "../analisis-inventario/modelo-random-forest";

import { calcularMetricas } from "../analisis-inventario/evaluacion-modelo";

async function main() {
  // 1. Obtener el historial de ventas
  const historial = await obtenerHistorialVentas();

  // 2. Preparar los datos
  const datos = prepararDatosModelo(historial);

  // 3. Separar entrenamiento y evaluación
  const conjunto = separarDatos(datos);

  // 4. Entrenar y generar predicciones
  const resultados = await entrenarRandomForest(
    conjunto.entrenamiento,
    conjunto.evaluacion,
  );

  // 5. Mostrar resultados
  console.log("===== RESULTADOS RANDOM FOREST =====");
  console.log("Registros de entrenamiento:", conjunto.entrenamiento.length);
  console.log("Registros de evaluación:", conjunto.evaluacion.length);
  console.log("Predicciones generadas:", resultados.length);

  console.log("\nPrimeras 5 predicciones:");
  console.table(resultados.slice(0, 5));

  console.log("\nÚltimas 5 predicciones:");
  console.table(resultados.slice(-5));

  // 6. Calcular métricas
  const metricas = calcularMetricas(resultados);

  console.log("\n===== MÉTRICAS RANDOM FOREST =====");
  console.log("MAE:", metricas.mae);
  console.log("RMSE:", metricas.rmse);
}

main().catch((error) => {
  console.error("Error ejecutando Random Forest:", error);
  process.exit(1);
});
