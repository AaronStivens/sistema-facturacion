import { NumeroAleatorio } from "./numero_aleatorio";

export function GenerarFechaAleatoria(anio: number, mes: number): Date {
  const ultimoDia = new Date(anio, mes, 0).getDate();
  const dia = NumeroAleatorio(1, ultimoDia);

  return new Date(anio, mes - 1, dia);
}
