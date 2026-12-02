import { obtenerVentasMensuales } from "../analisis-inventario/analisis-ventas";

async function probar() {
  try {
    const resultado = await obtenerVentasMensuales();

    console.table(resultado);

    const totalUnidades = resultado.reduce(
      (total, mes) => total + mes.unidades_vendidas,
      0,
    );

    console.log("Total de unidades:", totalUnidades);
  } catch (error) {
    console.error("Error al probar el análisis:", error);
  } finally {
    process.exit();
  }
}

probar();
