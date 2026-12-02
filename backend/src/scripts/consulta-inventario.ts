import { obtenerExistenciasProductos } from "../analisis-inventario/consulta-inventario";

async function main() {
  const existencias = await obtenerExistenciasProductos();

  console.log("===== EXISTENCIAS ACTUALES =====");

  console.log("Productos encontrados:", existencias.length);

  console.table(existencias.slice(0, 10));

  const totalExistencias = existencias.reduce(
    (total, producto) => total + producto.existencia,
    0,
  );

  console.log("\nUnidades totales en inventario:", totalExistencias);
}

main().catch((error) => {
  console.error("Error consultando inventario:", error);
  process.exit(1);
});
