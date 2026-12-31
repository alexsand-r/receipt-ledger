// PeriodSummary
import type { ExpenseType } from "../../type/TransactionType";
interface PeriodSummary {
  totalSum: number;
  data: ExpenseType[];
}
export const PeriodSummary = ({ totalSum, data }: PeriodSummary) => {
  const uniqueCategoriesCount = new Set(data.map((item) => item.category)).size;
  return (
    <section className="pt-2 mb-4">
      <div className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
        Витрачено за період
      </div>
      <div className="flex items-baseline gap-2 mt-1">
        <span className="text-4xl font-bold tracking-tight text-zinc-900">
          {totalSum.toFixed(2)}
        </span>
        <span className="text-lg font-semibold text-zinc-400">UAH</span>
      </div>
      <div className="text-xs text-zinc-500 mt-1 flex items-center gap-1.5">
        <span>Категорій - {uniqueCategoriesCount}</span>
      </div>
    </section>
  );
};
