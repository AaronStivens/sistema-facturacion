
import { PronosticoProducto } from "./pronostico-demanda";

export interface RecomendacionInventario extends PronosticoProducto {
    existencia_actual: number;
    stock_seguridad: number;
    stock_objetivo: number;
    cantidad_reponer: number;
    estado_inventario: "Reabastecer" | "Suficiente" | "Sin demanda";
}

export function generarRecomendaciones(
    pronosticos: PronosticoProducto[],
    existencias: { id_producto: number; existencia: number }[]
): RecomendacionInventario[] {

    return pronosticos.map(pronostico => {

        const productoInventario = existencias.find(
            producto =>
                producto.id_producto === pronostico.id_producto
        );

        if (!productoInventario) {
            throw new Error(
                `No se encontró existencia del producto ${pronostico.id_producto}`
            );
        }

        const existencia = Number(productoInventario.existencia);

        if (!Number.isFinite(existencia) || existencia < 0) {
            throw new Error(
                `Existencia inválida para el producto ${pronostico.id_producto}`
            );
        }

        const stockSeguridad = Math.ceil(
            pronostico.demanda_estimada * 0.5
        );

        const stockObjetivo =
            Math.ceil(pronostico.demanda_estimada) + stockSeguridad;

        const cantidadReponer = Math.max(
            0,
            stockObjetivo - existencia
        );

        let estado: RecomendacionInventario["estado_inventario"];

        if (pronostico.demanda_estimada === 0) {
            estado = "Sin demanda";
        } else if (cantidadReponer > 0) {
            estado = "Reabastecer";
        } else {
            estado = "Suficiente";
        }

        return {
            ...pronostico,
            existencia_actual: existencia,
            stock_seguridad: stockSeguridad,
            stock_objetivo: stockObjetivo,
            cantidad_reponer: cantidadReponer,
            estado_inventario: estado
        };
    });
}
