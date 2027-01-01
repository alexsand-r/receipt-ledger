// StatsMonthsPage
import { Link, useParams, useNavigate } from "react-router-dom";
import type { ExpenseType } from "../../type/TransactionType";

interface StatsMonthsPageProps {
  data: ExpenseType[];
}

const MONTH_NAMES: Record<string, string> = {
  "01": "Січень",
  "02": "Лютий",
  "03": "Березень",
  "04": "Квітень",
  "05": "Травень",
  "06": "Червень",
  "07": "Липень",
  "08": "Серпень",
  "09": "Вересень",
  "10": "Жовтень",
  "11": "Листопад",
  "12": "Грудень",
};

export const StatsMonthsPage = ({ data }: StatsMonthsPageProps) => {
  const { year } = useParams<{ year: string }>();
  const navigate = useNavigate();

  const yearExpenses = year
    ? data.filter((item) => item.date?.startsWith(`${year}-`))
    : [];

  const uniqueMonths = new Set(
    yearExpenses
      .map((item) => item.date?.slice(5, 7))
      .filter((month): month is string => Boolean(month)),
  );

  // Від 01 до 12 (якщо треба навпаки — поміняй на b.localeCompare(a))
  const arrMonths = [...uniqueMonths].sort((a, b) => a.localeCompare(b));

  return (
    <section className="flex-1 mb-1">
      <div className="flex justify-between gap-3 mb-3 items-center">
        <h1 className="text-xl font-bold">Витрати за {year ?? ""} рік</h1>
        <Link
          to="/stats"
          className="self-center flex items-center justify-center leading-none px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-900 text-sm font-medium hover:bg-emerald-200 transition-colors"
        >
          Назад
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 pr-1">
        {arrMonths.map((month) => {
          const monthExpenses = yearExpenses.filter(
            (item) => item.date?.slice(5, 7) === month,
          );
          const sum = monthExpenses.reduce(
            (acc, item) => acc + (item.sum ?? 0),
            0,
          );

          return (
            <div
              onClick={() => navigate(`/stats/${year}/${month}`)}
              key={month}
              className="bg-emerald-500 px-2 cursor-pointer py-1 rounded-lg flex flex-col items-center justify-center text-white"
            >
              <h2 className="text-lg font-semibold">
                {MONTH_NAMES[month] ?? month}
              </h2>
              <p className="text-sm text-emerald-50">{sum.toFixed(2)} грн</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
