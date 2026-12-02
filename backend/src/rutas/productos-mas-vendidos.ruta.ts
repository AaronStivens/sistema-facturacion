
import { Router } from "express";
import { obtenerProductosMasVendidosControlador } from "../controladores/inteligencia-inventario/productos-mas-vendidos.controller";

const router = Router();

/**
 * @swagger
 * /api/productos-mas-vendidos:
 *   get:
 *     summary: Obtener los cinco productos más vendidos
 *     description: Consulta los cinco productos con mayor cantidad de unidades vendidas durante 2026. Solo considera ventas completadas.
 *     tags: 
 *       - Inteligencia de Inventario
 *     responses:
 *       200:
 *         description: Productos más vendidos obtenidos correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                 datos:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id_producto:
 *                         type: integer
 *                         example: 3
 *                       producto:
 *                         type: string
 *                         example: Redragon Cobra M711
 *                       unidades_vendidas:
 *                         type: integer
 *                         example: 81
 *       500:
 *         description: Error al obtener los productos más vendidos.
 */
router.get("/", obtenerProductosMasVendidosControlador);

export default router;
