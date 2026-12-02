
import { DatosModelo } from "./preparacion-datos";

export interface ResultadoRandomForest {
    id_producto: number;
    producto: string;
    periodo: string;
    unidades_reales: number;
    unidades_predichas: number;
}

export async function entrenarRandomForest(
    entrenamiento: DatosModelo[],
    evaluacion: DatosModelo[]
): Promise<ResultadoRandomForest[]> {

    if (entrenamiento.length === 0 || evaluacion.length === 0) {
        throw new Error("No hay datos suficientes para entrenar o evaluar");
    }

    const { RandomForestRegressor } =
        await import("@am/decisiontree");

    const variablesEntrenamiento = entrenamiento.map(
        dato => dato.variables
    );

    const objetivosEntrenamiento = entrenamiento.map(
        dato => dato.objetivo
    );

  const modelo = new RandomForestRegressor({
    nEstimators: 20,
    bootstrap: true
});

    modelo.fit(
        variablesEntrenamiento,
        objetivosEntrenamiento
    );

    const predicciones = modelo.predict(
        evaluacion.map(dato => dato.variables)
    );

    return evaluacion.map((dato, indice) => ({
        id_producto: dato.id_producto,
        producto: dato.producto,
        periodo: dato.periodo,
        unidades_reales: dato.objetivo,
        unidades_predichas: Math.max(
            0,
            predicciones[indice]
        )
    }));
}
