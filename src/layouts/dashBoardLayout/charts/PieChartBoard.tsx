import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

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
        <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer>
                <PieChart>
                    <Pie
                        data={orderStatusData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent = 0 }) =>
                            `${name} ${(percent * 100).toFixed(0)}%`
                        }
                    >
                        {orderStatusData.map((entry: OrderStatusDatum, index: number) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={COLORS[index % COLORS.length]}
                            />
                        ))}
                    </Pie>

                    <Tooltip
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
    );
};

export default PieChartBoard;
