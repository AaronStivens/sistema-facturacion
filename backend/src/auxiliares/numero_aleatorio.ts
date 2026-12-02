
export function NumeroAleatorio(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Seleccionar un elemento aleatorio de un arreglo
export function SeleccionarAleatorio<T>(datos: T[]): T {
    if (datos.length === 0) {
        throw new Error("No se puede seleccionar de un arreglo vacío");
    }

    return datos[NumeroAleatorio(0, datos.length - 1)];
}
