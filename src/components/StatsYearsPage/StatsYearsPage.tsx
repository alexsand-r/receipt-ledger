// StatsYearsPage
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import type { ExpenseType } from "../../type/TransactionType";

interface StatsYearsPageProps {
  data: ExpenseType[];
}

export const StatsYearsPage = ({ data }: StatsYearsPageProps) => {
  const uniqueYear = new Set(data.map((item) => item.date.slice(0, 4)));
  const arrYear = [...uniqueYear].sort((a, b) => Number(b) - Number(a));
  const navigate = useNavigate();

  const getYearExpenses = (year: string) =>
    data.filter(
      (item) => item.date >= `${year}-01-01` && item.date <= `${year}-12-31`,
    );

  return (
    <section className="flex-1 mb-1">
      <div className="flex justify-between gap-3 mb-3 items-center">
        <h1 className="text-xl font-bold">Витрати по роках</h1>
        <Link
          to="/"
          className="flex items-center justify-center leading-none shrink-0 px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-900 text-sm font-medium hover:bg-emerald-200 transition-colors"
        >
          Назад
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 pr-1">
        {arrYear.map((year) => {
          const yearItems = getYearExpenses(year);
          const sum = yearItems.reduce((acc, item) => acc + item.sum, 0);
          return (
            <div
              onClick={() => navigate(`/stats/${year}`)}
              key={year}
              className="bg-emerald-500 px-2 py-1 rounded-lg flex flex-col items-center justify-center cursor-pointer transition-colors duration-200 ease-out hover:bg-emerald-600"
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
