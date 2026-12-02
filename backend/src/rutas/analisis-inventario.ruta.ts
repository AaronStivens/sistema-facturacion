import { Router } from "express";
import { obtenerInteligenciaInventarioControlador } from "../controladores/inteligencia-inventario/resultado.controller";

const router = Router();

/**
 * @swagger
 * /api/analisis-inventario:
 *   get:
 *     summary: Obtener inteligencia de inventario
 *     description: >
 *       Obtiene el pronóstico de demanda para el siguiente periodo,
 *       las existencias actuales y las recomendaciones de reabastecimiento
 *       para los productos registrados.
 *     tags:
 *       - Inteligencia de Inventario
 *     responses:
 *       200:
 *         description: Inteligencia de inventario obtenida correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: Inteligencia de inventario obtenida correctamente
 *                 datos:
 *                   type: object
 *                   properties:
 *                     periodo_pronosticado:
 *                       type: string
 *                       example: "2027-01"
 *                     resumen:
 *                       type: object
 *                       properties:
 *                         total_productos:
 *                           type: integer
 *                           example: 34
 *                         productos_reabastecer:
 *                           type: integer
 *                           example: 3
 *                         productos_suficientes:
 *                           type: integer
 *                           example: 27
 *                         productos_sin_demanda:
 *                           type: integer
 *                           example: 4
 *                         unidades_reponer:
 *                           type: integer
 *                           example: 4
 *                         demanda_total_estimada:
 *                           type: number
 *                           example: 68.33
 *                     productos:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id_producto:
 *                             type: integer
 *                             example: 12
 *                           producto:
 *                             type: string
 *                             example: ASUS Radeon RX 6600
 *                           demanda_estimada:
 *                             type: number
 *                             example: 4
 *                           existencia_actual:
 *                             type: number
 *                             example: 4
 *                           stock_seguridad:
 *                             type: number
 *                             example: 2
 *                           stock_objetivo:
 *                             type: number
 *                             example: 6
 *                           cantidad_reponer:
 *                             type: number
 *                             example: 2
 *                           estado_inventario:
 *                             type: string
 *                             enum:
 *                               - Reabastecer
 *                               - Suficiente
 *                               - Sin demanda
 *                             example: Reabastecer
 *       500:
 *         description: Error al obtener la inteligencia de inventario
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: Error al obtener la inteligencia de inventario
 *                 error:
 *                   type: string
 *                   example: Error desconocido
 */

router.get("/", obtenerInteligenciaInventarioControlador);

export default router;
