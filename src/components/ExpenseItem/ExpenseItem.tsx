// ExpenseItem   ---   Fuel, Sparkles
import { Sparkles } from "lucide-react";

import type { ExpenseType } from "../../type/TransactionType";
import { CATEGORY_META } from "../../type/categoryMeta";

interface ExpenseItemProps {
  data: ExpenseType[];
}

export const ExpenseItem = ({ data }: ExpenseItemProps) => {
  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
          Останні витрати
        </h2>
        <span className="text-[11px] text-zinc-400">Натисніть для правки</span>
      </div>

      <div className="max-h-80 overflow-y-auto space-y-2 pr-1">
        {data.map((item) => {
          const Icon =
            CATEGORY_META[item.category]?.icon ?? CATEGORY_META.other.icon;
          return (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 p-3 rounded-2xl border border-zinc-200 bg-white"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-700 shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    {CATEGORY_META[item.category]?.label ?? item.category}
                    {item.source === "ai" ? (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/60 shrink-0">
                        <Sparkles className="w-2.5 h-2.5" />
                        Чек AI
                      </span>
                    ) : (
                      <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-zinc-100 text-zinc-500 shrink-0">
                        Вручну
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-zinc-400 mt-0.5 flex items-center gap-1.5">
                    <span>{item.shop}</span>
                    <span>•</span>
                    <span>{item.date}</span>
                  </div>
                </div>
              </div>

              <span className="text-sm font-semibold text-zinc-900 tabular-nums whitespace-nowrap">
                {Number(item.sum).toFixed(2)} UAH
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};
