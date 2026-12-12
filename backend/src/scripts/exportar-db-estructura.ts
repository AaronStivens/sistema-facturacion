import conexion from "../../base-datos/conexion";
import { mkdir, writeFile } from "fs/promises";
import { resolve } from "path";
import dotenv from "dotenv";

dotenv.config({
  path: resolve(process.cwd(), ".env"),
});

async function ExportarEsquema() {
  try {
    console.log("Iniciando exportación del esquema de MySQL...");

    const nombreBD = process.env.DB_NAME;

    if (!nombreBD) {
      throw new Error("No se encontró DB_NAME en el archivo .env");
    }

    await conexion.raw(`USE ??`, [nombreBD]);

    console.log(`Base de datos seleccionada: ${nombreBD}`);

    console.log(`Base de datos: ${nombreBD}`);

    const tablasBD = await conexion("information_schema.tables")
      .select("TABLE_NAME")
      .where("TABLE_SCHEMA", nombreBD)
      .where("TABLE_TYPE", "BASE TABLE")
      .orderBy("TABLE_NAME");

    const columnasBD = await conexion("information_schema.columns")
      .select(
        "TABLE_NAME",
        "COLUMN_NAME",
        "COLUMN_TYPE",
        "IS_NULLABLE",
        "COLUMN_KEY",
      )
      .where("TABLE_SCHEMA", nombreBD)
      .orderBy("TABLE_NAME")
      .orderBy("ORDINAL_POSITION");

    const indicesBD = await conexion("information_schema.statistics")
      .distinct("TABLE_NAME", "INDEX_NAME")
      .where("TABLE_SCHEMA", nombreBD)
      .whereNot("INDEX_NAME", "PRIMARY")
      .orderBy("TABLE_NAME")
      .orderBy("INDEX_NAME");

    const relacionesBD = await conexion("information_schema.key_column_usage")
      .select(
        "TABLE_NAME",
        "COLUMN_NAME",
        "REFERENCED_TABLE_NAME",
        "REFERENCED_COLUMN_NAME",
      )
      .where("TABLE_SCHEMA", nombreBD)
      .whereNotNull("REFERENCED_TABLE_NAME");

    const tablas = [];

    for (const tabla of tablasBD) {
      console.log(`Procesando tabla: ${tabla.TABLE_NAME}`);

      const columnas = columnasBD
        .filter((columna) => columna.TABLE_NAME === tabla.TABLE_NAME)
        .map((columna) => ({
          nombre: columna.COLUMN_NAME,
          tipo: columna.COLUMN_TYPE,
          pk: columna.COLUMN_KEY === "PRI",
          nulo: columna.IS_NULLABLE === "YES",
        }));

      const indices = indicesBD
        .filter((indice) => indice.TABLE_NAME === tabla.TABLE_NAME)
        .map((indice) => indice.INDEX_NAME);

      const relaciones = relacionesBD
        .filter((relacion) => relacion.TABLE_NAME === tabla.TABLE_NAME)
        .map((relacion) => ({
          columna: relacion.COLUMN_NAME,
          referencia: `${relacion.REFERENCED_TABLE_NAME}.${relacion.REFERENCED_COLUMN_NAME}`,
        }));

      const resultadoConteo = await conexion(tabla.TABLE_NAME)
        .count({ total: "*" })
        .first();

      const filas = Number(resultadoConteo?.total ?? 0);

      tablas.push({
        nombre: tabla.TABLE_NAME,
        filas,
        columnas,
        indices,
        relaciones,
        politicas_rls: [],
      });
    }

    const exportacion = {
      generado_at: new Date().toISOString(),
      motor: "mysql",
      tablas,
    };

    const carpetaDocs = resolve(__dirname, "../../../docs");

    await mkdir(carpetaDocs, { recursive: true });

    const rutaArchivo = resolve(carpetaDocs, "db-export.json");

    await writeFile(rutaArchivo, JSON.stringify(exportacion, null, 2), "utf-8");

    console.log("--------------------------------");
    console.log("EXPORTACIÓN COMPLETADA");
    console.log(`Base de datos: ${nombreBD}`);
    console.log(`Tablas exportadas: ${tablas.length}`);
    console.log(`Archivo generado: ${rutaArchivo}`);
    console.log("--------------------------------");
  } catch (error) {
    console.error("Error al exportar el esquema:", error);
    process.exitCode = 1;
  } finally {
    await conexion.destroy();
  }
}

ExportarEsquema();
