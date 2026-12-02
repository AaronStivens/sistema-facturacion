import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import type { IVentaMensual } from "../servicios/analisisVentas";

interface GraficaVentasMensualesProps {
  ventas: IVentaMensual[];
}

const nombresMeses: Record<string, string> = {
  "2026-01": "Ene",
  "2026-02": "Feb",
  "2026-03": "Mar",
  "2026-04": "Abr",
  "2026-05": "May",
  "2026-06": "Jun",
  "2026-07": "Jul",
  "2026-08": "Ago",
  "2026-09": "Sep",
  "2026-10": "Oct",
  "2026-11": "Nov",
  "2026-12": "Dic",
};

function GraficaVentasMensuales({ ventas }: GraficaVentasMensualesProps) {
  const datosGrafica = ventas.map((venta) => ({
    ...venta,
    nombre_mes: nombresMeses[venta.mes] ?? venta.mes,
  }));

  return (
    <section className="grafica-ventas-contenedor">
      <div className="grafica-ventas-encabezado">
        <div>
          <h3>Ventas mensuales</h3>
          <p>Unidades vendidas durante el año 2026</p>
        </div>
      </div>

      <div className="grafica-ventas">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={datosGrafica}
            margin={{
              top: 15,
              right: 15,
              left: 0,
              bottom: 5,
            }}
          >
            <CartesianGrid
              stroke="#34445c"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="nombre_mes"
              stroke="#8fa3bf"
              tick={{ fill: "#a9bdd9", fontSize: 12 }}
              axisLine={{ stroke: "#40516a" }}
              tickLine={false}
            />

            <YAxis
              stroke="#8fa3bf"
              tick={{ fill: "#a9bdd9", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />

            <Tooltip
              cursor={{ fill: "#34445c", opacity: 0.35 }}
              contentStyle={{
                backgroundColor: "#151f30",
                border: "1px solid #40516a",
                borderRadius: "8px",
                color: "#f1f5f9",
              }}
              labelStyle={{ color: "#a9bdd9" }}
              formatter={(valor) => [`${valor} unidades`, "Ventas"]}
            />

            <Bar
              dataKey="unidades_vendidas"
              name="Unidades vendidas"
              fill="#3b82f6"
              radius={[5, 5, 0, 0]}
              maxBarSize={55}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default GraficaVentasMensuales;
