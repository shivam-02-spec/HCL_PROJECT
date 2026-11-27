import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { currency, type Sale } from "../data/sales";
import { ChartPanel } from "./ChartPanel";

type ChartsProps = {
  sales: Sale[];
  loading: boolean;
};

const monthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const colors = ["#2563eb", "#06b6d4", "#8b5cf6", "#f59e0b"];
const tooltipStyle = {
  border: "1px solid #e2e8f0",
  borderRadius: 10,
  boxShadow: "0 8px 24px rgba(15, 23, 42, .08)",
  fontSize: 12,
};
const moneyTick = (value: number) => (value >= 1000 ? `₹${(value / 1000).toFixed(0)}k` : `₹${value}`);
const formatTooltip = (value: number | string) => currency(Number(value));

function EmptyChart({ loading }: { loading: boolean }) {
  return (
    <div className="flex h-[250px] items-center justify-center rounded-lg border border-dashed border-slate-200 text-center">
      <div>
        <div className="mx-auto mb-2 h-8 w-8 animate-pulse rounded-full bg-slate-100" />
        <p className="text-xs font-medium text-slate-500">
          {loading ? "Loading chart data…" : "No sales match these filters"}
        </p>
        {!loading && <p className="mt-1 text-[11px] text-slate-400">Try changing your selections.</p>}
      </div>
    </div>
  );
}

export function Charts({ sales, loading }: ChartsProps) {
  const monthly = monthLabels.map((month, index) => {
    const rows = sales.filter((sale) => sale.month === index);
    return {
      month,
      revenue: rows.reduce((total, sale) => total + sale.amount, 0),
      target: rows.reduce((total, sale) => total + sale.target, 0),
    };
  });

  const regionData = ["North", "South", "East", "West"].map((region) => ({
    region,
    revenue: sales
      .filter((sale) => sale.region === region)
      .reduce((total, sale) => total + sale.amount, 0),
  }));
  const categoryData = [...new Set(sales.map((sale) => sale.category))].map((category) => ({
    category,
    revenue: sales
      .filter((sale) => sale.category === category)
      .reduce((total, sale) => total + sale.amount, 0),
  }));
  const repData = [...new Set(sales.map((sale) => sale.representative))]
    .map((representative) => ({
      representative,
      revenue: sales
        .filter((sale) => sale.representative === representative)
        .reduce((total, sale) => total + sale.amount, 0),
    }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);
  const trend = monthly.map((month) => ({ month: month.month, revenue: month.revenue }));
  const isEmpty = loading || sales.length === 0;

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <ChartPanel
        title="Monthly Revenue vs Target"
        subtitle="Revenue performance against monthly goals"
        className="lg:col-span-2"
      >
        {isEmpty ? (
          <EmptyChart loading={loading} />
        ) : (
          <div className="h-[280px] w-full sm:h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={monthly} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#eef2f7" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 10 }}
                  tickFormatter={moneyTick}
                  width={55}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={formatTooltip}
                  labelStyle={{ color: "#475569", fontWeight: 600 }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 11, paddingTop: 10 }} />
                <Bar dataKey="revenue" name="Revenue" fill="#2563eb" radius={[5, 5, 0, 0]} maxBarSize={28} />
                <Line
                  type="monotone"
                  dataKey="target"
                  name="Target"
                  stroke="#f59e0b"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: "#f59e0b", strokeWidth: 0 }}
                  activeDot={{ r: 5 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        )}
      </ChartPanel>

      <ChartPanel title="Sales by Region" subtitle="Revenue contribution across regions">
        {isEmpty ? (
          <EmptyChart loading={loading} />
        ) : (
          <div className="h-[270px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={regionData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <CartesianGrid stroke="#eef2f7" horizontal={false} />
                <XAxis dataKey="region" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 10 }} tickFormatter={moneyTick} />
                <Tooltip contentStyle={tooltipStyle} formatter={formatTooltip} />
                <Bar dataKey="revenue" name="Revenue" fill="#2563eb" radius={[5, 5, 0, 0]} maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </ChartPanel>

      <ChartPanel title="Product Category" subtitle="Share of revenue by category">
        {isEmpty ? (
          <EmptyChart loading={loading} />
        ) : (
          <div className="relative h-[270px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="revenue"
                  nameKey="category"
                  cx="50%"
                  cy="46%"
                  innerRadius={62}
                  outerRadius={94}
                  paddingAngle={4}
                  stroke="none"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={entry.category} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={formatTooltip} />
                <Legend iconType="circle" verticalAlign="bottom" wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-x-0 top-[39%] text-center">
              <p className="text-[10px] text-slate-400">Categories</p>
              <p className="text-sm font-bold text-slate-800">{categoryData.length}</p>
            </div>
          </div>
        )}
      </ChartPanel>

      <ChartPanel title="Top 5 Sales Representatives" subtitle="Highest revenue contributors">
        {isEmpty ? (
          <EmptyChart loading={loading} />
        ) : (
          <div className="h-[270px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={repData}
                layout="vertical"
                margin={{ top: 4, right: 14, left: 8, bottom: 0 }}
              >
                <CartesianGrid stroke="#eef2f7" horizontal={false} />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 10 }} tickFormatter={moneyTick} />
                <YAxis
                  type="category"
                  dataKey="representative"
                  axisLine={false}
                  tickLine={false}
                  width={92}
                  tick={{ fill: "#64748b", fontSize: 10 }}
                />
                <Tooltip contentStyle={tooltipStyle} formatter={formatTooltip} />
                <Bar dataKey="revenue" name="Revenue" fill="#06b6d4" radius={[0, 5, 5, 0]} maxBarSize={25} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </ChartPanel>

      <ChartPanel title="Sales Trend by Month" subtitle="Monthly revenue movement">
        {isEmpty ? (
          <EmptyChart loading={loading} />
        ) : (
          <div className="h-[270px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trend} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={0.24} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#eef2f7" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 10 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 10 }} tickFormatter={moneyTick} />
                <Tooltip contentStyle={tooltipStyle} formatter={formatTooltip} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke="#2563eb"
                  strokeWidth={2.5}
                  fill="url(#revenueFill)"
                  activeDot={{ r: 5 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </ChartPanel>
    </div>
  );
}
