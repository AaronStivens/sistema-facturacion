import conexion from "../../base-datos/conexion";

export interface RegistroVentaMensual {
    id_producto: number;
    id_categoria: number;
    producto: string;
    periodo: string;
    mes_numero: number;
    unidades_vendidas: number;
    ventas_mes_anterior: number | null;
    ventas_hace_2_meses: number | null;
    ventas_hace_3_meses: number | null;
    promedio_3_meses: number | null;
}

export interface DatosModelo {
    id_producto: number;
    id_categoria: number;
    producto: string;
    periodo: string;    
    variables: number[];// Variables predictivas    
    objetivo: number;// Valor que queremos predecir
}

export interface ConjuntoDatos {
    entrenamiento: DatosModelo[];
    evaluacion: DatosModelo[];
}


export async function obtenerHistorialVentas(): Promise<RegistroVentaMensual[]> {

    const consulta = `
        WITH RECURSIVE meses AS (
            SELECT DATE('2026-01-01') AS mes

            UNION ALL

            SELECT DATE_ADD(mes, INTERVAL 1 MONTH)
            FROM meses
            WHERE mes < '2026-12-01'
        ),

        ventas_mensuales AS (
            SELECT
                p.id_producto,
                p.id_categoria,
                p.nombre AS producto,
                m.mes,
                MONTH(m.mes) AS mes_numero,
                COALESCE(SUM(d.cantidad), 0) AS unidades_vendidas

            FROM productos p
            CROSS JOIN meses m

            LEFT JOIN ventas v
                ON v.estado = 'completada'
                AND v.fecha >= m.mes
                AND v.fecha < DATE_ADD(m.mes, INTERVAL 1 MONTH)

            LEFT JOIN detalle_venta d
                ON d.id_venta = v.id_venta
                AND d.id_producto = p.id_producto

            GROUP BY
                p.id_producto,
                p.id_categoria,
                p.nombre,
                m.mes
        ),

        variables_predictivas AS (
            SELECT
                id_producto,
                id_categoria,
                producto,
                mes,
                mes_numero,
                unidades_vendidas,

                LAG(unidades_vendidas, 1) OVER (
                    PARTITION BY id_producto ORDER BY mes
                ) AS ventas_mes_anterior,

                LAG(unidades_vendidas, 2) OVER (
                    PARTITION BY id_producto ORDER BY mes
                ) AS ventas_hace_2_meses,

                LAG(unidades_vendidas, 3) OVER (
                    PARTITION BY id_producto ORDER BY mes
                ) AS ventas_hace_3_meses,

                AVG(unidades_vendidas) OVER (
                    PARTITION BY id_producto
                    ORDER BY mes
                    ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING
                ) AS promedio_3_meses

            FROM ventas_mensuales
        )

        SELECT
            id_producto,
            id_categoria,
            producto,
            DATE_FORMAT(mes, '%Y-%m') AS periodo,
            mes_numero,
            unidades_vendidas,
            ventas_mes_anterior,
            ventas_hace_2_meses,
            ventas_hace_3_meses,
            ROUND(promedio_3_meses, 2) AS promedio_3_meses

        FROM variables_predictivas
        ORDER BY id_producto, mes;
    `;

    const resultado = await conexion.raw(consulta);
    
    const filas = (
        Array.isArray(resultado) && Array.isArray(resultado[0])
            ? resultado[0]
            : resultado
    ) as RegistroVentaMensual[];

    return filas.map(fila => ({
        ...fila,
        id_producto: Number(fila.id_producto),
        id_categoria: Number(fila.id_categoria),
        mes_numero: Number(fila.mes_numero),
        unidades_vendidas: Number(fila.unidades_vendidas),
        ventas_mes_anterior: fila.ventas_mes_anterior === null
            ? null : Number(fila.ventas_mes_anterior),
        ventas_hace_2_meses: fila.ventas_hace_2_meses === null
            ? null : Number(fila.ventas_hace_2_meses),
        ventas_hace_3_meses: fila.ventas_hace_3_meses === null
            ? null : Number(fila.ventas_hace_3_meses),
        promedio_3_meses: fila.promedio_3_meses === null
            ? null : Number(fila.promedio_3_meses)
    }));
}


export function prepararDatosModelo(
    registros: RegistroVentaMensual[]
): DatosModelo[] {

    return registros        
        .filter(registro =>
            registro.ventas_mes_anterior !== null &&
            registro.ventas_hace_2_meses !== null &&
            registro.ventas_hace_3_meses !== null &&
            registro.promedio_3_meses !== null
        )
        .map(registro => ({
            id_producto: registro.id_producto,
            id_categoria: registro.id_categoria,
            producto: registro.producto,
            periodo: registro.periodo,

            variables: [
                registro.id_producto,
                registro.id_categoria,
                registro.mes_numero,
                registro.ventas_mes_anterior!,
                registro.ventas_hace_2_meses!,
                registro.ventas_hace_3_meses!,
                registro.promedio_3_meses!
            ],

            objetivo: registro.unidades_vendidas
        }));
}


export function separarDatos(
    datos: DatosModelo[]
): ConjuntoDatos {

    const entrenamiento = datos.filter(dato =>
        dato.periodo >= "2026-04" &&
        dato.periodo <= "2026-09"
    );

    const evaluacion = datos.filter(dato =>
        dato.periodo >= "2026-10" &&
        dato.periodo <= "2026-11"
    );

    return {
        entrenamiento,
        evaluacion
    };
}
