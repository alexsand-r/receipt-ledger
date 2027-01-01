// StatsMonthExpensesPage
import { Link, useParams } from "react-router-dom";
import { PeriodSummary } from "../PeriodSummary/PeriodSummary";
import { ExpenseCategory } from "../ExpenseCategory/ExpenseCategory";
import { ExpenseItem } from "../ExpenseItem/ExpenseItem";
import type { ExpenseType } from "../../type/TransactionType";

interface Props {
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

export const StatsMonthExpensesPage = ({ data }: Props) => {
  const { year, month } = useParams<{ year: string; month: string }>();

  const monthExpenses =
    year && month
      ? data.filter((item) => item.date?.startsWith(`${year}-${month}-`))
      : [];

  const totalSum = monthExpenses.reduce(
    (acc, item) => acc + (item.sum ?? 0),
    0,
  );

  const monthTitle = month ? (MONTH_NAMES[month] ?? month) : "";

  return (
    <section className="flex-1 mb-6">
      <div className="flex justify-between gap-3 mb-3 items-center">
        <h1 className="text-xl font-bold">
          {monthTitle} {year ?? ""}
        </h1>
        <Link
          to={year ? `/stats/${year}` : "/stats"}
          className="flex items-center justify-center leading-none shrink-0 px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-900 text-sm font-medium hover:bg-emerald-200 transition-colors"
        >
          Назад
        </Link>
      </div>

      {monthExpenses.length === 0 ? (
        <p className="text-sm text-gray-500">За цей місяць витрат немає.</p>
      ) : (
        <>
          <PeriodSummary totalSum={totalSum} data={monthExpenses} />
          <ExpenseCategory data={monthExpenses} totalSum={totalSum} />
          <ExpenseItem data={monthExpenses} />
        </>
      )}
    </section>
  );
};
