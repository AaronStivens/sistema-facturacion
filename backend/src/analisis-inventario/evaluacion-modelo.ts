
import { ResultadoBaseline } from "./modelo-baseline";

export interface MetricasModelo {
    mae: number;
    rmse: number;
}

export function calcularMetricas(
    resultados: ResultadoBaseline[]
): MetricasModelo {
    if (resultados.length === 0) {
        throw new Error("No existen resultados para evaluar");
    }

    const errores = resultados.map(
        resultado =>
            resultado.unidades_reales -
            resultado.unidades_predichas
    );

    const mae =
        errores.reduce(
            (suma, error) => suma + Math.abs(error),
            0
        ) / errores.length;

    const rmse = Math.sqrt(
        errores.reduce(
            (suma, error) => suma + error ** 2,
            0
        ) / errores.length
    );

    return {
        mae: Number(mae.toFixed(4)),
        rmse: Number(rmse.toFixed(4))
    };
}
