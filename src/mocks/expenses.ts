// src/mocks/expenses.ts
import type { ExpenseType } from "../type/TransactionType";

export const mockExpenses: ExpenseType[] = [
  {
    id: "1",
    sum: 840.8,
    shop: "Сільпо",
    category: "groceries",
    date: "2026-12-13",
    source: "ai",
  },
  {
    id: "2",
    sum: 1450.0,
    shop: "ОККО",
    category: "fuel",
    date: "2026-12-14",
    source: "manual",
  },
  {
    id: "3",
    sum: 620.32,
    shop: "Водоканал",
    category: "utilities",
    date: "2026-12-15",
    source: "manual",
  },
  {
    id: "4",
    sum: 10000.01,
    shop: "Сільпо",
    category: "groceries",
    date: "2026-12-13",
    source: "ai",
  },
];
