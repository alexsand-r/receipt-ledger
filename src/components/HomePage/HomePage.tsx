// src/components/HomePage/HomePage.tsx
import { PeriodSummary } from "../PeriodSummary/PeriodSummary";
import { ExpenseCategory } from "../ExpenseCategory/ExpenseCategory";
import { ExpenseItem } from "../ExpenseItem/ExpenseItem";
import type { ExpenseType } from "../../type/TransactionType";

interface HomePageProps {
  totalSum: number;
  data: ExpenseType[];
}

export const HomePage = ({ totalSum, data }: HomePageProps) => {
  return (
    <main className="flex-1 mb-6">
      <PeriodSummary totalSum={totalSum} data={data} />
      <ExpenseCategory data={data} totalSum={totalSum} />
      <ExpenseItem data={data} />
    </main>
  );
};
