
import {
    generarPronosticoDemanda
} from "../src/analisis-inventario/pronostico-demanda"

import {
    RegistroVentaMensual
} from "../src/analisis-inventario/preparacion-datos";

describe("Pronóstico dinámico de demanda", () => {

    it("debe pronosticar febrero de 2027 usando noviembre, diciembre y enero", () => {

        const historial: RegistroVentaMensual[] = [
            {
                id_producto: 1,
                id_categoria: 1,
                producto: "Mouse Logitech",
                periodo: "2026-11",
                mes_numero: 11,
                unidades_vendidas: 10,
                ventas_mes_anterior: 8,
                ventas_hace_2_meses: 7,
                ventas_hace_3_meses: 6,
                promedio_3_meses: 7
            },
            {
                id_producto: 1,
                id_categoria: 1,
                producto: "Mouse Logitech",
                periodo: "2026-12",
                mes_numero: 12,
                unidades_vendidas: 20,
                ventas_mes_anterior: 10,
                ventas_hace_2_meses: 8,
                ventas_hace_3_meses: 7,
                promedio_3_meses: 8.33
            },
            {
                id_producto: 1,
                id_categoria: 1,
                producto: "Mouse Logitech",
                periodo: "2027-01",
                mes_numero: 1,
                unidades_vendidas: 30,
                ventas_mes_anterior: 20,
                ventas_hace_2_meses: 10,
                ventas_hace_3_meses: 8,
                promedio_3_meses: 12.67
            }
        ];

        const resultado = generarPronosticoDemanda(historial);

        expect(resultado).toHaveLength(1);
        expect(resultado[0].periodo_pronosticado).toBe("2027-02");
        expect(resultado[0].ventas_hace_2_meses).toBe(10);
        expect(resultado[0].ventas_mes_anterior).toBe(20);
        expect(resultado[0].ventas_ultimo_mes).toBe(30);
        expect(resultado[0].demanda_estimada).toBe(20);
    });

});
