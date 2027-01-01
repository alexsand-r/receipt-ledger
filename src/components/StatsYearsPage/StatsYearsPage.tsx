// StatsYearsPage

import type { ExpenseType } from "../../type/TransactionType";

interface StatsYearsPageProps {
  data: ExpenseType[];
}

export const StatsYearsPage = ({ data }: StatsYearsPageProps) => {
  const uniqueYear = new Set(data.map((item) => item.date.slice(0, 4)));
  const arrYear = [...uniqueYear].sort((a, b) => Number(b) - Number(a));

  const getYearExpenses = (year: string) =>
    data.filter(
      (item) => item.date >= `${year}-01-01` && item.date <= `${year}-12-31`,
    );

  return (
    <section className="flex-1 mb-1">
      <h1 className="text-xl font-bold mb-4">Витрати по роках</h1>
      <div className="grid grid-cols-2 gap-3 max-h-[55dvh] overflow-y-auto pr-1">
        {arrYear.map((year) => {
          const yearItems = getYearExpenses(year);
          const sum = yearItems.reduce((acc, item) => acc + item.sum, 0);

          return (
            <div
              key={year}
              className="bg-emerald-500 p-2 rounded-lg flex flex-col items-center justify-center cursor-pointer transition-colors duration-200 ease-out hover:bg-emerald-600"
            >
              <h2 className="text-lg font-semibold text-white">{year}</h2>
              <p className="text-sm text-emerald-50">{sum.toFixed(2)} грн</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
