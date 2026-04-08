import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ChartErrorBoundary } from "./ChartErrorBoundary";

type OrderStatusDatum = {
  name: string;
  value: number;
};

interface PieChartBoardProps {
  orderStatusData: OrderStatusDatum[];
  COLORS: string[];
}

const PieChartBoard = ({ orderStatusData, COLORS }: PieChartBoardProps) => {
  return (
    <ChartErrorBoundary>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <PieChart>
            <Pie
              data={orderStatusData}
              cx="50%"
              cy="50%"
              outerRadius={80}
              dataKey="value"
              isAnimationActive={false}
              label={({ name, value, percent = 0 }) =>
                `${name}: ${value} (${(percent * 100).toFixed(0)}%)`
              }
            >
              {orderStatusData.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip
              formatter={(value: number, name: string) => [`${value}`, name]}
              contentStyle={{
                backgroundColor: "rgba(31, 41, 55, 0.8)",
                borderColor: "#4B5563",
              }}
              itemStyle={{ color: "#E5E7EB" }}
            />

            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </ChartErrorBoundary>
  );
};

export default PieChartBoard;