
import {
    obtenerHistorialVentas
} from "../analisis-inventario/preparacion-datos"

import {
    generarPronosticoDemanda
} from "../analisis-inventario/pronostico-demanda";

async function main() {

    const historial = await obtenerHistorialVentas();

    const pronosticos = generarPronosticoDemanda(historial);

    console.log("===== PRONÓSTICO DE DEMANDA =====");

    console.log("Productos pronosticados:", pronosticos.length);

    console.log("\nPrimeros 10 productos:");
    console.table(pronosticos.slice(0, 10));

    console.log("\nÚltimos 5 productos:");
    console.table(pronosticos.slice(-5));

    const demandaTotal = pronosticos.reduce(
        (total, producto) =>
            total + producto.demanda_estimada,
        0
    );

    console.log(
        "\nDemanda estimada total:",
        demandaTotal.toFixed(2),
        "unidades"
    );
}

main().catch(error => {
    console.error("Error generando pronóstico:", error);
    process.exit(1);
});
