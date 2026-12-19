// src/mocks/expenses.ts
import type { ExpenseType } from "../type/TransactionType";

export const mockExpenses: ExpenseType[] = [
  {
    id: "1",
    sum: 840.8,
    shop: "Сільпо",
    category: "groceries",
    date: "2026-12-13",
  },
  {
    id: "2",
    sum: 1450,
    shop: "ОККО",
    category: "fuel",
    date: "2026-12-14",
  },
  {
    id: "3",
    sum: 620,
    shop: "Водоканал",
    category: "utilities",
    date: "2026-12-15",
  },
];
