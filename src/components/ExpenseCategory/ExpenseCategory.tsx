// ExpenseCategory
import type {
  ExpenseType,
  ExpenseCategoryType,
} from "../../type/TransactionType";
import { CATEGORY_META } from "../../type/categoryMeta";

interface ExpenseCategoryProps {
  data: ExpenseType[];
  totalSum: number;
}

type CategoryRow = {
  category: ExpenseCategoryType;
  sum: number;
};

export const ExpenseCategory = ({ data, totalSum }: ExpenseCategoryProps) => {
  const rows: CategoryRow[] = [];

  for (const item of data) {
    const existingRow = rows.find((row) => row.category === item.category);

    if (existingRow) {
      existingRow.sum += item.sum;
    } else {
      rows.push({ category: item.category, sum: item.sum });
    }
  }

  rows.sort((a, b) => b.sum - a.sum);

  const topRow = rows[0];
  const topLabel = topRow ? CATEGORY_META[topRow.category].label : "-";

  return (
    <section className="bg-zinc-50/90 border border-zinc-200/70 rounded-2xl p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
          Категорії витрат
        </h2>
        <span className="text-[11px] font-medium text-zinc-600 bg-white px-2 py-0.5 rounded-md border border-zinc-200/60">
          Топ: {topLabel}
        </span>
      </div>

      <div className="w-full h-2 bg-zinc-200 mb-3 rounded-full overflow-hidden flex">
        {totalSum > 0 &&
          rows.map((row) => {
            const meta = CATEGORY_META[row.category];
            const widthPercent = (row.sum / totalSum) * 100;

            return (
              <div
                key={row.category}
                style={{ width: `${widthPercent}%` }}
                className={`h-full ${meta.dotClass}`}
              />
            );
          })}
      </div>

      <ul className="flex flex-col gap-1.5">
        {rows.map((item) => {
          const meta = CATEGORY_META[item.category];
          return (
            <li
              key={item.category}
              className="flex items-center gap-2 justify-between"
            >
              <span className="flex items-center">
                <span
                  className={`inline-block mr-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${meta.dotClass}`}
                />

                <span className="mr-4">{meta.label}</span>
                <span className="text-zinc-400 tabular-nums">
                  {((item.sum / totalSum) * 100).toFixed(2)} %
                </span>
              </span>

              <span className="uppercase tabular-nums">{item.sum} UAH</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
