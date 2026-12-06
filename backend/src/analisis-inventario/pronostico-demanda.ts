
import { RegistroVentaMensual } from "./preparacion-datos";

export interface PronosticoProducto {
    id_producto: number;
    id_categoria: number;
    producto: string;
    ventas_hace_2_meses: number;
    ventas_mes_anterior: number;
    ventas_ultimo_mes: number;
    demanda_estimada: number;
    periodo_pronosticado: string;
}

export function generarPronosticoDemanda(
    historial: RegistroVentaMensual[]
): PronosticoProducto[] {

    if (historial.length === 0) {
        throw new Error(
            "No existe historial de ventas para generar el pronóstico"
        );
    }

    // Obtener los periodos disponibles en orden cronológico
    const periodos = [...new Set(
        historial.map(registro => registro.periodo)
    )].sort();

    if (periodos.length < 3) {
        throw new Error(
            "Se necesitan al menos tres meses de historial"
        );
    }

    // Seleccionar los últimos tres meses
    const ultimosTresMeses = periodos.slice(-3);

    const [
        periodoHaceDosMeses,
        periodoMesAnterior,
        ultimoPeriodo
    ] = ultimosTresMeses;

    // Verificar que los tres periodos sean consecutivos
    for (let i = 1; i < ultimosTresMeses.length; i++) {
        const [anioAnterior, mesAnterior] =
            ultimosTresMeses[i - 1].split("-").map(Number);

        const [anioActual, mesActual] =
            ultimosTresMeses[i].split("-").map(Number);

        const mesEsperado = mesAnterior === 12 ? 1 : mesAnterior + 1;
        const anioEsperado =
            mesAnterior === 12 ? anioAnterior + 1 : anioAnterior;

        if (
            mesActual !== mesEsperado ||
            anioActual !== anioEsperado
        ) {
            throw new Error(
                "Los últimos tres meses del historial no son consecutivos"
            );
        }
    }

    // Calcular el periodo siguiente
    const [anioUltimo, mesUltimo] =
        ultimoPeriodo.split("-").map(Number);

    const siguienteMes = mesUltimo === 12 ? 1 : mesUltimo + 1;
    const siguienteAnio =
        mesUltimo === 12 ? anioUltimo + 1 : anioUltimo;

    const periodoPronosticado =
        `${siguienteAnio}-${String(siguienteMes).padStart(2, "0")}`;

    // Agrupar el historial por producto
    const productos = new Map<number, RegistroVentaMensual[]>();

    for (const registro of historial) {
        if (!productos.has(registro.id_producto)) {
            productos.set(registro.id_producto, []);
        }

        productos.get(registro.id_producto)!.push(registro);
    }

    const pronosticos: PronosticoProducto[] = [];

    for (const [idProducto, registros] of productos) {

        const primero = registros.find(
            registro => registro.periodo === periodoHaceDosMeses
        );

        const segundo = registros.find(
            registro => registro.periodo === periodoMesAnterior
        );

        const tercero = registros.find(
            registro => registro.periodo === ultimoPeriodo
        );

        if (!primero || !segundo || !tercero) {
            throw new Error(
                `Historial incompleto para el producto ${idProducto}`
            );
        }

        // Baseline: promedio de los últimos tres meses
        const promedio = (
            primero.unidades_vendidas +
            segundo.unidades_vendidas +
            tercero.unidades_vendidas
        ) / 3;

        pronosticos.push({
            id_producto: idProducto,
            id_categoria: tercero.id_categoria,
            producto: tercero.producto,
            ventas_hace_2_meses: primero.unidades_vendidas,
            ventas_mes_anterior: segundo.unidades_vendidas,
            ventas_ultimo_mes: tercero.unidades_vendidas,
            demanda_estimada: Math.max(
                0,
                Number(promedio.toFixed(2))
            ),
            periodo_pronosticado: periodoPronosticado
        });
    }

    return pronosticos;
}
