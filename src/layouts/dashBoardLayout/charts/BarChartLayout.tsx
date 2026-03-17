import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps,
} from "recharts";
import type { TooltipIndex } from "recharts/types/state/tooltipSlice";
import { ChartErrorBoundary } from "./ChartErrorBoundary";

// #region Sample data

// #endregion
const getIntroOfPage = (label: string | number | undefined) => {
  if (label === "Page A") {
    return "Page A is about men's clothing";
  }
  if (label === "Page B") {
    return "Page B is about women's dress";
  }
  if (label === "Page C") {
    return "Page C is about women's bag";
  }
  if (label === "Page D") {
    return "Page D is about household goods";
  }
  if (label === "Page E") {
    return "Page E is about food";
  }
  if (label === "Page F") {
    return "Page F is about baby food";
  }
  return "";
};

const CustomTooltip = ({
  active,
  payload,
  label,
}: TooltipContentProps<string | number, string>) => {
  const isVisible = active && payload && payload.length;
  return (
    <div
      className="custom-tooltip"
      style={{ visibility: isVisible ? "visible" : "hidden" }}
    >
      {isVisible && (
        <>
          <p className="label">{`${label} : ${payload[0].value}`}</p>
          <p className="intro">{getIntroOfPage(label)}</p>
          <p className="desc">Anything you want can be displayed here.</p>
        </>
      )}
    </div>
  );
};

const BarChartLayout = ({
  isAnimationActive = true,
  defaultIndex,
  data,
  bar1Key = "uv",
  bar1Name = "Ingresos",
  bar1Color = "#3B82F6",
  bar2Key = "pv",
  bar2Name = "Egresos",
  bar2Color = "#A78BFA",
}: {
  isAnimationActive?: boolean;
  defaultIndex?: TooltipIndex;
  data: any[];
  bar1Key?: string;
  bar1Name?: string;
  bar1Color?: string;
  bar2Key?: string;
  bar2Name?: string;
  bar2Color?: string;
}) => {
  return (
    <ChartErrorBoundary>
    <ResponsiveContainer width="100%" height={280} minWidth={0} minHeight={200}>
      <BarChart
        data={data}
        margin={{
          top: 5,
          right: 0,
          left: 0,
          bottom: 0,
        }}
      >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis width={40} />
      <Tooltip
        content={CustomTooltip}
        isAnimationActive={isAnimationActive}
        defaultIndex={defaultIndex}
      />
      <Legend />
      {/* Series configurables */}
      <Bar
        dataKey={bar1Key}
        name={bar1Name}
        barSize={20}
        fill={bar1Color}
        isAnimationActive={isAnimationActive}
      />
      <Bar
        dataKey={bar2Key}
        name={bar2Name}
        barSize={20}
        fill={bar2Color}
        isAnimationActive={isAnimationActive}
      />
    </BarChart>
    </ResponsiveContainer>
    </ChartErrorBoundary>
  );
};

export default BarChartLayout;
