import { lazy, Suspense, useMemo, useState } from "react";
import {
  Banknote,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  ShoppingBag,
  Target,
} from "lucide-react";
import { MetricCard } from "../components/MetricCard";
import { currency, type Sale } from "../data/sales";

const Charts = lazy(() =>
  import("../components/Charts").then((module) => ({ default: module.Charts })),
);

type Filters = {
  region: string;
  category: string;
  year: string;
};

type DashboardProps = {
  sales: Sale[];
  allSales: Sale[];
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  range: string;
  onRangeChange: (range: string) => void;
  loading: boolean;
  error: string;
};

const monthKey = (sale: Sale) => sale.year * 12 + sale.month;

function percentChange(current: number, previous: number) {
  if (!previous) return current ? 100 : 0;
  return ((current - previous) / previous) * 100;
}

export function Dashboard({
  sales,
  allSales,
  filters,
  onFiltersChange,
  range,
  onRangeChange,
  loading,
  error,
}: DashboardProps) {
  const [search, setSearch] = useState("");
  const sortedByMonth = [...sales].sort((a, b) => monthKey(b) - monthKey(a));
  const currentMonth = sortedByMonth[0] ? monthKey(sortedByMonth[0]) : -1;
  const currentMonthSales = sales.filter((sale) => monthKey(sale) === currentMonth);
  const previousMonthSales = sales.filter((sale) => monthKey(sale) === currentMonth - 1);

  const totals = (rows: Sale[]) => ({
    revenue: rows.reduce((sum, sale) => sum + sale.amount, 0),
    orders: rows.length,
    profit: rows.reduce((sum, sale) => sum + sale.profit, 0),
    target: rows.reduce((sum, sale) => sum + sale.target, 0),
  });
  const current = totals(currentMonthSales);
  const previous = totals(previousMonthSales);
  const overall = totals(sales);
  const currentAov = current.orders ? current.revenue / current.orders : 0;
  const previousAov = previous.orders ? previous.revenue / previous.orders : 0;
  const achievement = overall.target ? (overall.revenue / overall.target) * 100 : 0;
  const previousAchievement = previous.target ? (previous.revenue / previous.target) * 100 : 0;
  const options = useMemo(
    () => ({
      regions: [...new Set(allSales.map((sale) => sale.region))].sort(),
      categories: [...new Set(allSales.map((sale) => sale.category))].sort(),
      years: [...new Set(allSales.map((sale) => sale.year))].sort(),
    }),
    [allSales],
  );

  const metrics = [
    {
      title: "Total Revenue",
      value: currency(overall.revenue),
      change: percentChange(current.revenue, previous.revenue),
      detail: "Across selected period",
      icon: <Banknote size={19} />,
    },
    {
      title: "Total Orders",
      value: overall.orders.toLocaleString("en-IN"),
      change: percentChange(current.orders, previous.orders),
      detail: "Orders processed",
      icon: <ShoppingBag size={19} />,
    },
    {
      title: "Total Profit",
      value: currency(overall.profit),
      change: percentChange(current.profit, previous.profit),
      detail: "Estimated gross profit",
      icon: <ChartNoAxesCombined size={19} />,
    },
    {
      title: "Average Order Value",
      value: currency(overall.orders ? overall.revenue / overall.orders : 0),
      change: percentChange(currentAov, previousAov),
      detail: "Revenue per order",
      icon: <BriefcaseBusiness size={19} />,
    },
    {
      title: "Target Achievement",
      value: `${achievement.toFixed(1)}%`,
      change: achievement - previousAchievement,
      detail: "Revenue vs target",
      icon: <Target size={19} />,
    },
  ];

  const recentSales = [...sales]
    .sort((a, b) => b.timestamp - a.timestamp)
    .filter((sale) => {
      const term = search.trim().toLowerCase();
      return (
        !term ||
        sale.customer.toLowerCase().includes(term) ||
        sale.product.toLowerCase().includes(term) ||
        sale.region.toLowerCase().includes(term)
      );
    })
    .slice(0, 8);

  function updateFilter(key: keyof Filters, value: string) {
    onFiltersChange({ ...filters, [key]: value });
  }

  return (
    <>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-slate-500">Good morning, here&apos;s your overview</p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Performance at a glance
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Explore sales health and trends across your business.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["region", "Region", ["All regions", ...options.regions]],
              ["category", "Category", ["All categories", ...options.categories]],
              ["year", "Year", ["All years", ...options.years.map(String)]],
            ] as const
          ).map(([key, label, values]) => (
            <label key={key} className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5">
              <span className="text-[11px] font-medium text-slate-400">{label}</span>
              <select
                value={filters[key]}
                onChange={(event) => updateFilter(key, event.target.value)}
                className="max-w-[118px] bg-transparent text-xs font-semibold text-slate-700 outline-none"
                aria-label={`Filter by ${label.toLowerCase()}`}
              >
                {values.map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </label>
          ))}
          <label className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 sm:hidden">
            <span className="text-[11px] font-medium text-slate-400">Date range</span>
            <select
              value={range}
              onChange={(event) => onRangeChange(event.target.value)}
              className="max-w-[118px] bg-transparent text-xs font-semibold text-slate-700 outline-none"
              aria-label="Filter by date range"
            >
              {["All time", "Last 12 months", "Last 6 months", "Last 3 months"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {error && (
        <div role="alert" className="mb-5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <section aria-label="Key performance indicators" className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {metrics.map((metric) => (
          <MetricCard key={metric.title} {...metric} loading={loading} />
        ))}
      </section>

      <Suspense
        fallback={
          <div className="panel mb-4 flex h-72 items-center justify-center text-xs text-slate-400">
            Loading charts…
          </div>
        }
      >
        <Charts sales={sales} loading={loading} />
      </Suspense>

      <section className="panel mt-4 overflow-hidden">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:px-5">
          <div>
            <h2 className="text-sm font-bold text-slate-900">Recent Sales</h2>
            <p className="mt-1 text-xs text-slate-400">Latest transactions in your selected view</p>
          </div>
          <label className="relative">
            <span className="sr-only">Search recent sales</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search sales..."
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white sm:w-48"
            />
          </label>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[690px] text-left text-xs">
            <thead className="bg-slate-50 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Product</th>
                <th className="px-5 py-3">Region</th>
                <th className="px-5 py-3">Sales amount</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-5 py-9 text-center text-slate-400">
                    Loading recent sales…
                  </td>
                </tr>
              ) : recentSales.length ? (
                recentSales.map((sale) => (
                  <tr key={sale.id} className="transition hover:bg-slate-50/70">
                    <td className="whitespace-nowrap px-5 py-3.5 font-semibold text-slate-700">
                      {sale.customer}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-slate-500">{sale.product}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-slate-500">{sale.region}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 font-semibold text-slate-700">
                      {currency(sale.amount)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5">
                      <span
                        className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                          sale.status === "Completed"
                            ? "bg-emerald-50 text-emerald-700"
                            : sale.status === "Shipped"
                              ? "bg-blue-50 text-blue-700"
                              : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {sale.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-slate-500">
                      {new Intl.DateTimeFormat("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }).format(sale.timestamp)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-slate-400">
                    No sales found. Try adjusting your filters or search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {!loading && (
          <div className="border-t border-slate-100 px-5 py-3 text-[11px] text-slate-400">
            Showing {recentSales.length} of {sales.length.toLocaleString("en-IN")} sales
          </div>
        )}
      </section>
    </>
  );
}
