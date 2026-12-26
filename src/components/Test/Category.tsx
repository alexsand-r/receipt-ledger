// test

// ExpenseCategory
import type {
  ExpenseCategoryType,
  ExpenseType,
} from "../../type/TransactionType";
import { CATEGORY_META } from "../../type/categoryMeta";

interface ExpenseCategoryProps {
  data: ExpenseType[];
  totalSum: number;
}

export const ExpenseCategory = ({ data, totalSum }: ExpenseCategoryProps) => {
  const totalsByCategory = data.reduce<
    Partial<Record<ExpenseCategoryType, number>>
  >((acc, item) => {
    acc[item.category] = (acc[item.category] ?? 0) + item.sum;
    return acc;
  }, {});

  const entries = Object.entries(totalsByCategory) as [
    ExpenseCategoryType,
    number,
  ][];

  const topEntry = entries.reduce<[ExpenseCategoryType, number] | null>(
    (best, current) => (!best || current[1] > best[1] ? current : best),
    null,
  );

  return (
    <section className="bg-zinc-50/90 border border-zinc-200/70 rounded-2xl p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
          Категорії витрат
        </h2>
        <span className="text-[11px] font-medium text-zinc-600 bg-white px-2 py-0.5 rounded-md border border-zinc-200/60">
          Топ: {topEntry ? CATEGORY_META[topEntry[0]].label : "—"}
        </span>
      </div>

      <div className="w-full h-2 bg-zinc-200 mb-3 rounded-full overflow-hidden flex">
        {totalSum > 0 &&
          entries.map(([category, sum]) => {
            const meta = CATEGORY_META[category];

            return (
              <div
                key={category}
                style={{ width: `${(sum / totalSum) * 100}%` }}
                className={`h-full ${meta.dotClass}`}
              />
            );
          })}
      </div>

      <ul className="flex flex-col gap-1.5">
        {entries.map(([category, sum]) => {
          const meta = CATEGORY_META[category];

          return (
            <li
              key={category}
              className="flex items-center gap-2 justify-between"
            >
              <span className="flex items-center">
                <span
                  className={`inline-block mr-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${meta.dotClass}`}
                />
                <span className="mr-4">{meta.label}</span>
                <span className="text-zinc-400 tabular-nums">
                  {" "}
                  {((sum / totalSum) * 100).toFixed(2)} %
                </span>
              </span>

              <span className="uppercase tabular-nums">{sum} UAH</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
