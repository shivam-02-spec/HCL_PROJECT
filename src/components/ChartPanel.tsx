import type { ReactNode } from "react";

type ChartPanelProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  className?: string;
};

export function ChartPanel({ title, subtitle, children, className = "" }: ChartPanelProps) {
  return (
    <section className={`panel min-w-0 p-4 sm:p-5 ${className}`}>
      <div className="mb-4">
        <h2 className="text-sm font-bold text-slate-900">{title}</h2>
        <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
      </div>
      {children}
    </section>
  );
}
