import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type MetricCardProps = {
  title: string;
  value: string;
  change: number;
  detail: string;
  icon: ReactNode;
  loading: boolean;
};

export function MetricCard({ title, value, change, detail, icon, loading }: MetricCardProps) {
  const positive = change >= 0;

  return (
    <article className="panel p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500">{title}</p>
          {loading ? (
            <div className="mt-3 h-7 w-28 animate-pulse rounded bg-slate-100" />
          ) : (
            <p className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              {value}
            </p>
          )}
        </div>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700">
          {icon}
        </span>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px]">
        <span
          className={`inline-flex items-center gap-0.5 rounded-md px-1.5 py-1 font-semibold ${
            positive ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
          }`}
        >
          {positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
          {Math.abs(change).toFixed(1)}%
        </span>
        <span className="text-slate-400">vs last month</span>
        <span className="ml-auto hidden text-slate-400 sm:inline">{detail}</span>
      </div>
    </article>
  );
}
