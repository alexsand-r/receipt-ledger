// ExpenseItem
import { Coffee, Fuel, Sparkles } from "lucide-react";

export const ExpenseItem = () => {
  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
          Останні витрати
        </h2>
        <span className="text-[11px] text-zinc-400">Натисніть для правки</span>
      </div>

      <div className="space-y-2">
        {/* Запис 1: Вручну */}
        <div className="flex items-center justify-between gap-3 p-3 rounded-2xl border border-zinc-200 bg-white">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-700 shrink-0">
              <Coffee className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-semibold text-zinc-900 truncate">
                  Кава в дорозі
                </span>
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-zinc-100 text-zinc-500 shrink-0">
                  Вручну
                </span>
              </div>
              <div className="text-xs text-zinc-400 mt-0.5 flex items-center gap-1.5">
                <span>Кафе та кава</span>
                <span>•</span>
                <span>14 груд, 09:15</span>
              </div>
            </div>
          </div>

          <span className="text-sm font-semibold text-zinc-900 tabular-nums whitespace-nowrap">
            65.00 UAH
          </span>
        </div>

        {/* Запис 2: Чек AI */}
        <div className="flex items-center justify-between gap-3 p-3 rounded-2xl border border-zinc-200 bg-white">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-700 shrink-0">
              <Fuel className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-semibold text-zinc-900 truncate">
                  OKKO
                </span>
                <span className="inline-flex items-center gap-0.5 text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/60 shrink-0">
                  <Sparkles className="w-2.5 h-2.5" />
                  Чек AI
                </span>
              </div>
              <div className="text-xs text-zinc-400 mt-0.5 flex items-center gap-1.5">
                <span>Транспорт</span>
                <span>•</span>
                <span>13 груд, 18:40</span>
              </div>
            </div>
          </div>

          <span className="text-sm font-semibold text-zinc-900 tabular-nums whitespace-nowrap">
            400.66 UAH
          </span>
        </div>
      </div>
    </section>
  );
};
