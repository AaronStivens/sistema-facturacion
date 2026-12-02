import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import type { IProductoMasVendido } from "../servicios/productosMasVendidos";
import "../estilos/GraficaProductosMasVendidos.css"

interface Props {
  datos: IProductoMasVendido[];
}

function GraficaProductosMasVendidos({ datos }: Props) {
  return (
    <div className="grafica-productos-mas-vendidos">
      <h3>Productos más vendidos</h3>
      <p>Top 5 de productos por unidades vendidas</p>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={datos}
          layout="vertical"
          margin={{ top: 10, right: 25, left: 15, bottom: 10 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#34445c"
            horizontal={false}
          />

          <XAxis type="number" stroke="#a9bdd9" allowDecimals={false} />

          <YAxis
            type="category"
            dataKey="producto"
            stroke="#a9bdd9"
            width={145}
            tick={{ fontSize: 11 }}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "#222f43",
              border: "1px solid #34445c",
              borderRadius: "8px",
              color: "#f1f5f9",
            }}
            formatter={(valor) => [`${valor} unidades`, "Vendidas"]}
          />

          <Bar
            dataKey="unidades_vendidas"
            fill="#20b9a5"
            radius={[0, 5, 5, 0]}
            barSize={22}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default GraficaProductosMasVendidos;
