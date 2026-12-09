import express from "express";
import cors from "cors";
import "dotenv/config";
import swaggerUi from "swagger-ui-express";
import documentacionSwagger from "./configuracion/swagger";
import conexion from "../base-datos/conexion";
import "reflect-metadata";
import autenticacion from "./rutas/autenticacion.ruta";

//Rutas
import crearCategoriaRuta from "./rutas/crear-categoria.ruta";
import obtenercategoriasRuta from "./rutas/obtener-categoria.ruta";
import eliminarcategoriaRuta from "./rutas/eliminar-categoria.ruta";
import crearProductoRuta from "./rutas/crear-producto.ruta";
import obtenerProductoRuta from "./rutas/obtener-producto.ruta";
import eliminarProductoRuta from "./rutas/eliminar-producto.ruta";
import crearClienteRuta from "./rutas/crear-cliente.ruta";
import obtenerClienteRuta from "./rutas/obtener-cliente.ruta";
import eliminarClienteRuta from "./rutas/eliminar-cliente.ruta";
import editarProductoRuta from "./rutas/editar-cliente.ruta";
import obtenerFacturas from "./rutas/obtener-facturas.ruta";
import crearFactura from "./rutas/crear-factura.ruta";
import anularFactura from "./rutas/eliminar-factura.ruta";
import generarFacturaPDF from "./rutas/generar-facturapdf.ruta";
import inteligenciaInventarioRutas from "./rutas/analisis-inventario.ruta";
import analisisVentasRutas from "./rutas/analisis-ventas.ruta";
import productosMasVendidosRutas from "./rutas/productos-mas-vendidos.ruta";

const app = express();
app.disable("x-powered-by");
const PUERTO = process.env.PORT || 3000;

const origenesPermitidos = [
  "http://localhost:5173",
  process.env.FRONTEND_URL,
].filter(Boolean) as string[];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || origenesPermitidos.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Origen no permitido por CORS"));
    },
  }),
);
app.use(express.json());
app.use(
  "/api/documentacion",
  swaggerUi.serve,
  swaggerUi.setup(documentacionSwagger),
);

// HealthCheck
app.get("/api/estado-bd", async (_req, res) => {
  try {
    await conexion.raw("SELECT 1");

    res.json({
      estado: "Correcto",
      mensaje: "Conexión con MySQL establecida correctamente",
    });
  } catch (error) {
    console.error("Error de conexión:", error);

    res.status(500).json({
      estado: "Error",
      mensaje: "No se pudo conectar con MySQL",
    });
  }
});

//---------------------------------------------------------------
//Categorias
//---------------------------------------------------------------
app.use("/api/categorias", crearCategoriaRuta);
app.use("/api/categorias", obtenercategoriasRuta);
app.use("/api/categorias", eliminarcategoriaRuta);

//---------------------------------------------------------------
//Productos
//---------------------------------------------------------------
app.use("/api/productos", crearProductoRuta);
app.use("/api/productos", obtenerProductoRuta);
app.use("/api/productos", eliminarProductoRuta);

//---------------------------------------------------------------
//Clientes
//---------------------------------------------------------------
app.use("/api/clientes", crearClienteRuta);
app.use("/api/clientes", obtenerClienteRuta);
app.use("/api/clientes", eliminarClienteRuta);
app.use("/api/clientes", editarProductoRuta);

//---------------------------------------------------------------
//Facturas
//---------------------------------------------------------------
app.use("/api/facturas", obtenerFacturas);
app.use("/api/facturas", crearFactura);
app.use("/api/facturas", anularFactura);
app.use("/api/facturas", generarFacturaPDF);

//---------------------------------------------------------------
//Login
//---------------------------------------------------------------
app.use("/api/autenticacion", autenticacion);

//---------------------------------------------------------------
//Ciencia datos
//---------------------------------------------------------------
app.use("/api/analisis-inventario", inteligenciaInventarioRutas);
app.use("/api/analisis-ventas", analisisVentasRutas);
app.use("/api/productos-mas-vendidos", productosMasVendidosRutas);

// Iniciar servidor
app.listen(PUERTO, () => {
  console.log(`Servidor ejecutándose en el puerto ${PUERTO}`);
});
