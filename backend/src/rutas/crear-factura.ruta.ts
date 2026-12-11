
import { Router } from "express";
import { crearFacturaController } from "../controladores/facturas/crear-factura.controller";
import { autenticar } from "../../middleware/autenticador";
import { autorizarRol } from "../../middleware/autorizarRol";

const router = Router();

/**
 * @swagger
 * /api/facturas/crear:
 *   post:
 *     summary: Crear una factura
 *     description: Registra una nueva factura.
 *     tags:
 *       - Facturas
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CrearFacturaDTO'
 *     responses:
 *       201:
 *         description: Factura creada correctamente. 
 *       500:
 *         description: Error interno del servidor.
 */
router.post("/crear",autenticar,autorizarRol("administrador","vendedor","demo"),crearFacturaController);

export default router;
