import {
  BarChart3,
  Boxes,
  ChartNoAxesCombined,
  FileText,
  LayoutDashboard,
  Users,
} from "lucide-react";

const items = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Sales Analytics", icon: ChartNoAxesCombined },
  { label: "Products", icon: Boxes },
  { label: "Customers", icon: Users },
  { label: "Reports", icon: FileText },
];

type SidebarProps = {
  activePage: string;
  onNavigate: (page: string) => void;
};

export function Sidebar({ activePage, onNavigate }: SidebarProps) {
  return (
    <aside className="fixed inset-x-0 top-0 z-30 flex h-[104px] flex-col bg-[#10233f] px-4 py-3 text-white lg:inset-y-0 lg:h-auto lg:w-[258px] lg:items-stretch lg:px-5 lg:py-7">
      <a href="#" className="flex items-center gap-3" aria-label="Sales overview">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-500">
          <BarChart3 size={22} strokeWidth={2.5} />
        </span>
        <span className="hidden sm:block">
          <span className="block text-sm font-bold tracking-wide">NEXUS</span>
          <span className="block text-[10px] font-medium tracking-[0.2em] text-blue-200">
            SALES INTELLIGENCE
          </span>
        </span>
      </a>
      <nav className="mt-2 min-w-0 lg:mt-12" aria-label="Main navigation">
        <p className="mb-3 hidden px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400 lg:block">
          Workspace
        </p>
        <div className="flex gap-1 overflow-x-auto lg:flex-col lg:space-y-1">
          {items.map(({ label, icon: Icon }) => (
            <button
              key={label}
              type="button"
              onClick={() => onNavigate(label)}
              className={`flex shrink-0 items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[10px] font-medium transition sm:px-3 sm:text-xs lg:w-full lg:gap-3 lg:py-3 lg:text-sm ${
                activePage === label
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-950/20"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </div>
      </nav>
      <div className="hidden rounded-xl border border-white/10 bg-white/5 p-4 lg:mt-auto lg:block">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-semibold text-white">Monthly goal</span>
          <span className="text-[11px] text-blue-200">On track</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[76%] rounded-full bg-blue-400" />
        </div>
        <p className="mt-2 text-[11px] text-slate-400">Keep up the great work.</p>
      </div>
      <div className="hidden border-t border-white/10 pt-5 text-xs text-slate-400 lg:block">
        HCL NASSCOM · Data Visualization
      </div>
    </aside>
  );
}
