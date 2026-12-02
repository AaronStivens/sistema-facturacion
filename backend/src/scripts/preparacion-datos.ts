
import {
    obtenerHistorialVentas,
    prepararDatosModelo,
    separarDatos
} from "../analisis-inventario/preparacion-datos"

async function main() {
    const historial = await obtenerHistorialVentas();

    const datos = prepararDatosModelo(historial);

    const conjunto = separarDatos(datos);

    console.log("===== RESULTADOS ETL =====");

    console.log("Registros históricos:", historial.length);
    console.log("Registros preparados:", datos.length);

    console.log(
        "Registros de entrenamiento:",
        conjunto.entrenamiento.length
    );

    console.log(
        "Registros de evaluación:",
        conjunto.evaluacion.length
    );

    console.log("\nPrimer registro preparado:");
    console.log(datos[0]);

    console.log("\nÚltimo registro de evaluación:");
    console.log(conjunto.evaluacion.at(-1));
}

main().catch(error => {
    console.error("Error preparando los datos:", error);
    process.exit(1);
});
