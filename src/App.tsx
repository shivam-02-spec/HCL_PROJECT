import { useEffect, useMemo, useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Topbar } from "./components/Topbar";
import { Dashboard } from "./pages/Dashboard";
import { loadSalesData, type Sale } from "./data/sales";

export default function App() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activePage, setActivePage] = useState("Dashboard");
  const [range, setRange] = useState("All time");
  const [filters, setFilters] = useState({
    region: "All regions",
    category: "All categories",
    year: "All years",
  });

  useEffect(() => {
    loadSalesData()
      .then(setSales)
      .catch((cause: unknown) => {
        setError(cause instanceof Error ? cause.message : "Unable to load sales data.");
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredSales = useMemo(() => {
    let rows = sales.filter(
      (sale) =>
        (filters.region === "All regions" || sale.region === filters.region) &&
        (filters.category === "All categories" || sale.category === filters.category) &&
        (filters.year === "All years" || String(sale.year) === filters.year),
    );

    if (range !== "All time" && rows.length) {
      const months = Number(range.replace("Last ", "").replace(" months", ""));
      const latest = Math.max(...rows.map((sale) => sale.timestamp));
      const cutoff = new Date(latest);
      cutoff.setMonth(cutoff.getMonth() - months + 1);
      cutoff.setDate(1);
      rows = rows.filter((sale) => sale.timestamp >= cutoff.getTime());
    }

    return rows;
  }, [sales, filters, range]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <div className="min-h-screen pt-[104px] lg:pt-0 lg:pl-[258px]">
        <Topbar range={range} onRangeChange={setRange} />
        <main className="mx-auto max-w-[1600px] px-4 pb-10 pt-6 sm:px-6 lg:px-8">
          {activePage === "Dashboard" ? (
            <Dashboard
              sales={filteredSales}
              allSales={sales}
              filters={filters}
              onFiltersChange={setFilters}
              range={range}
              onRangeChange={setRange}
              loading={loading}
              error={error}
            />
          ) : (
            <section className="panel mt-8 flex min-h-72 flex-col items-center justify-center px-6 text-center">
              <span className="mb-3 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                Coming soon
              </span>
              <h1 className="text-xl font-bold text-slate-900">{activePage}</h1>
              <p className="mt-2 max-w-md text-sm text-slate-500">
                The {activePage.toLowerCase()} workspace is planned for a future release. Your
                interactive sales dashboard is ready in the Dashboard view.
              </p>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
