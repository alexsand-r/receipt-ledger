// Header.tsx
import { BarChart3 } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export const Header = () => {
  const { pathname } = useLocation();
  const isStatsActive = pathname.startsWith("/stats");

  const now = new Date();
  const month = now.toLocaleDateString("uk-UA", { month: "long" });
  const periodLabel = `${month[0].toUpperCase()}${month.slice(1)} ${now.getFullYear()}`;
  return (
    <header className="flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-2.5">
        <button
          title="Вийти з акаунту"
          className="w-9 h-9 rounded-full bg-white hover:bg-zinc-200 transition-colors flex items-center justify-center text-base font-bold text-zinc-800"
        >
          О
        </button>
        <div>
          <div className="text-xs text-zinc-400 font-medium">
            Особистий бюджет
          </div>
          <div className="text-sm font-semibold text-zinc-900 flex items-center gap-1">
            <span>Олексій</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <p className="text-sm">{periodLabel}</p>
        <Link
          to={isStatsActive ? "/" : "/stats"}
          aria-label="Статистика по місяцях"
          className={`p-2 rounded-xl transition-colors ${
            isStatsActive
              ? "bg-zinc-900 text-white"
              : "text-zinc-700 hover:bg-zinc-100"
          }`}
        >
          <BarChart3 size={25} strokeWidth={2} />
        </Link>
      </div>
    </header>
  );
};
