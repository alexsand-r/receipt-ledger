// NewExpenseInput
import type { ExpenseCategoryType } from "./TransactionType";

export type NewExpenseInput = {
  id: string;
  sum: number;
  shop: string;
  category: ExpenseCategoryType;
  date: string;
};
