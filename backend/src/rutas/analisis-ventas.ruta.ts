
import { Router } from "express";
import { obtenerAnalisisVentasControlador } from "../controladores/inteligencia-inventario/analisis-ventas.controller";

const router = Router();

/**
 * @swagger
 * /api/analisis-ventas:
 *   get:
 *     summary: Obtener análisis mensual de ventas
 *     description: Consulta las unidades vendidas, cantidad de facturas e importe total agrupados por mes durante 2026. Solo considera ventas completadas.
 *     tags: 
 *       - Inteligencia de Inventario
 *     responses:
 *       200:
 *         description: Análisis mensual de ventas obtenido correctamente.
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
 *                       mes:
 *                         type: string
 *                         example: "2026-01"
 *                       unidades_vendidas:
 *                         type: integer
 *                         example: 146
 *                       cantidad_facturas:
 *                         type: integer
 *                         example: 15
 *                       importe_total:
 *                         type: number
 *                         example: 467680
 *       500:
 *         description: Error al obtener el análisis de ventas.
 */
router.get("/", obtenerAnalisisVentasControlador);

export default router;
