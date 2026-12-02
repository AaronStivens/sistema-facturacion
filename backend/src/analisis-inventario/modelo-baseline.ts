
import { DatosModelo } from "./preparacion-datos";

export interface ResultadoBaseline {
    id_producto: number;
    producto: string;
    periodo: string;
    unidades_reales: number;
    unidades_predichas: number;
}

/* Modelo baseline: utiliza el promedio de las ventas de los últimos tres meses como predicción de las ventas del siguiente mes.*/

export function predecirBaseline(
    datos: DatosModelo[]
): ResultadoBaseline[] {

    return datos.map(dato => {

        // La posición 6 contiene el promedio de los últimos 3 meses.
        const promedioTresMeses = dato.variables[6];

        if (
            promedioTresMeses === undefined ||
            !Number.isFinite(promedioTresMeses)
        ) {
            throw new Error(
                `Promedio inválido para el producto ${dato.id_producto}`
            );
        }

        return {
            id_producto: dato.id_producto,
            producto: dato.producto,
            periodo: dato.periodo,
            unidades_reales: dato.objetivo,
            unidades_predichas: Math.max(0, promedioTresMeses)
        };
    });
}
