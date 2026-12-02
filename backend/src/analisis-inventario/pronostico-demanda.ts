
import {
    RegistroVentaMensual
} from "./preparacion-datos";

export interface PronosticoProducto {
    id_producto: number;
    id_categoria: number;
    producto: string;
    ventas_octubre: number;
    ventas_noviembre: number;
    ventas_diciembre: number;
    demanda_estimada: number;
    periodo_pronosticado: string;
}

export function generarPronosticoDemanda(
    historial: RegistroVentaMensual[]
): PronosticoProducto[] {

    const productos = new Map<number, RegistroVentaMensual[]>();

    // Agrupar el historial por producto
    for (const registro of historial) {
        if (!productos.has(registro.id_producto)) {
            productos.set(registro.id_producto, []);
        }

        productos.get(registro.id_producto)!.push(registro);
    }

    const pronosticos: PronosticoProducto[] = [];

    for (const [idProducto, registros] of productos) {

        const octubre = registros.find(
            registro => registro.periodo === "2026-10"
        );

        const noviembre = registros.find(
            registro => registro.periodo === "2026-11"
        );

        const diciembre = registros.find(
            registro => registro.periodo === "2026-12"
        );

        if (!octubre || !noviembre || !diciembre) {
            throw new Error(
                `Historial incompleto para el producto ${idProducto}`
            );
        }

        // Baseline: promedio de los últimos tres meses
        const promedio =
            (
                octubre.unidades_vendidas +
                noviembre.unidades_vendidas +
                diciembre.unidades_vendidas
            ) / 3;

        pronosticos.push({
            id_producto: idProducto,
            id_categoria: diciembre.id_categoria,
            producto: diciembre.producto,
            ventas_octubre: octubre.unidades_vendidas,
            ventas_noviembre: noviembre.unidades_vendidas,
            ventas_diciembre: diciembre.unidades_vendidas,
            demanda_estimada: Math.max(
                0,
                Number(promedio.toFixed(2))
            ),
            periodo_pronosticado: "2027-01"
        });
    }

    return pronosticos;
}
