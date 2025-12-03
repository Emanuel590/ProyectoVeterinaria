import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps,
} from "recharts";
import type { TooltipIndex } from "recharts/types/state/tooltipSlice";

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
}: {
  isAnimationActive?: boolean;
  defaultIndex?: TooltipIndex;
  data: any[];
}) => {
  return (
    <BarChart
      style={{
        width: "auto",
        maxWidth: "auto",
        maxHeight: "70vh",
        aspectRatio: 1.618,
      }}
      responsive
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
      <YAxis width="auto" />
      <Tooltip
        content={CustomTooltip}
        isAnimationActive={isAnimationActive}
        defaultIndex={defaultIndex}
      />
      <Legend />
      {/* uv: Ingresos, pv: Egresos */}
      <Bar
        dataKey="uv"
        name="Ingresos"
        barSize={20}
        fill="#3B82F6"
        isAnimationActive={isAnimationActive}
      />
      <Bar
        dataKey="pv"
        name="Egresos"
        barSize={20}
        fill="#A78BFA"
        isAnimationActive={isAnimationActive}
      />
    </BarChart>
  );
};

export default BarChartLayout;
