import { Bell, ChevronDown, Search } from "lucide-react";

type TopbarProps = {
  range: string;
  onRangeChange: (range: string) => void;
};

export function Topbar({ range, onRangeChange }: TopbarProps) {
  return (
    <header className="relative z-20 border-b border-slate-200 bg-white/95 backdrop-blur sm:sticky sm:top-0 lg:sticky lg:top-0">
      <div className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="min-w-0">
          <p className="truncate text-[11px] font-medium text-slate-400">Workspace / Overview</p>
          <h1 className="truncate text-base font-bold tracking-tight text-slate-900 sm:text-lg">
            Sales Performance Dashboard
          </h1>
        </div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <label className="relative hidden sm:block">
            <span className="sr-only">Date range</span>
            <select
              value={range}
              onChange={(event) => onRangeChange(event.target.value)}
              className="h-10 appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-3 pr-9 text-xs font-semibold text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            >
              {["All time", "Last 12 months", "Last 6 months", "Last 3 months"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={14}
            />
          </label>
          <button
            type="button"
            aria-label="Search"
            className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            <Search size={18} />
          </button>
          <button
            type="button"
            aria-label="Notifications"
            className="relative grid h-9 w-9 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            <Bell size={18} />
            <span className="absolute right-2 top-1.5 h-2 w-2 rounded-full border-2 border-white bg-rose-500" />
          </button>
          <div className="ml-1 flex items-center gap-2 border-l border-slate-200 pl-3">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
              AM
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-semibold text-slate-800">A. Manager</p>
              <p className="text-[10px] text-slate-400">Administrator</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
