// src/mocks/expenses.ts
import type { ExpenseType } from "../type/TransactionType";

export const mockExpenses: ExpenseType[] = [
  // 2027 (1 запис)
  {
    id: "2027-01-1",
    sum: 10000.01,
    shop: "Сільпо",
    category: "groceries",
    date: "2027-01-01",
    source: "ai",
  },

  // 2026 — Січень
  {
    id: "2026-01-1",
    sum: 1120.5,
    shop: "АТБ",
    category: "groceries",
    date: "2026-01-06",
    source: "manual",
  },
  {
    id: "2026-01-2",
    sum: 1580.0,
    shop: "ОККО",
    category: "fuel",
    date: "2026-01-14",
    source: "ai",
  },
  {
    id: "2026-01-3",
    sum: 1840.25,
    shop: "Полтаваобленерго",
    category: "utilities",
    date: "2026-01-22",
    source: "manual",
  },

  // 2026 — Лютий
  {
    id: "2026-02-1",
    sum: 960.4,
    shop: "Сільпо",
    category: "groceries",
    date: "2026-02-05",
    source: "ai",
  },
  {
    id: "2026-02-2",
    sum: 490.0,
    shop: "Аптека АНЦ",
    category: "health",
    date: "2026-02-12",
    source: "manual",
  },
  {
    id: "2026-02-3",
    sum: 1720.8,
    shop: "Водоканал",
    category: "utilities",
    date: "2026-02-20",
    source: "manual",
  },

  // 2026 — Березень
  {
    id: "2026-03-1",
    sum: 1340.1,
    shop: "Novus",
    category: "groceries",
    date: "2026-03-04",
    source: "ai",
  },
  {
    id: "2026-03-2",
    sum: 1640.0,
    shop: "WOG",
    category: "fuel",
    date: "2026-03-15",
    source: "manual",
  },
  {
    id: "2026-03-3",
    sum: 650.0,
    shop: "Кав'ярня",
    category: "household",
    date: "2026-03-26",
    source: "ai",
  },

  // 2026 — Квітень
  {
    id: "2026-04-1",
    sum: 1095.75,
    shop: "Сільпо",
    category: "groceries",
    date: "2026-04-07",
    source: "manual",
  },
  {
    id: "2026-04-2",
    sum: 1210.0,
    shop: "Укрзалізниця",
    category: "transport",
    date: "2026-04-16",
    source: "ai",
  },
  {
    id: "2026-04-3",
    sum: 890.5,
    shop: "Полтавагаз",
    category: "utilities",
    date: "2026-04-23",
    source: "manual",
  },

  // 2026 — Травень
  {
    id: "2026-05-1",
    sum: 1420.3,
    shop: "АТБ",
    category: "groceries",
    date: "2026-05-03",
    source: "ai",
  },
  {
    id: "2026-05-2",
    sum: 1790.0,
    shop: "ОККО",
    category: "fuel",
    date: "2026-05-11",
    source: "manual",
  },
  {
    id: "2026-05-3",
    sum: 1150.0,
    shop: "Rozetka",
    category: "household",
    date: "2026-05-27",
    source: "ai",
  },

  // 2026 — Червень
  {
    id: "2026-06-1",
    sum: 1285.6,
    shop: "Сільпо",
    category: "groceries",
    date: "2026-06-08",
    source: "manual",
  },
  {
    id: "2026-06-2",
    sum: 780.0,
    shop: "Піцерія",
    category: "household",
    date: "2026-06-17",
    source: "ai",
  },
  {
    id: "2026-06-3",
    sum: 930.4,
    shop: "Водоканал",
    category: "utilities",
    date: "2026-06-24",
    source: "manual",
  },

  // 2026 — Липень
  {
    id: "2026-07-1",
    sum: 1510.2,
    shop: "Fozzy",
    category: "groceries",
    date: "2026-07-05",
    source: "ai",
  },
  {
    id: "2026-07-2",
    sum: 1920.0,
    shop: "WOG",
    category: "fuel",
    date: "2026-07-13",
    source: "manual",
  },
  {
    id: "2026-07-3",
    sum: 560.0,
    shop: "Аптека Доброго Дня",
    category: "health",
    date: "2026-07-28",
    source: "manual",
  },

  // 2026 — Серпень
  {
    id: "2026-08-1",
    sum: 1180.9,
    shop: "Сільпо",
    category: "groceries",
    date: "2026-08-06",
    source: "ai",
  },
  {
    id: "2026-08-2",
    sum: 2350.0,
    shop: "Intertop",
    category: "household",
    date: "2026-08-18",
    source: "manual",
  },
  {
    id: "2026-08-3",
    sum: 740.0,
    shop: "Кінотеатр",
    category: "entertainment",
    date: "2026-08-25",
    source: "ai",
  },

  // 2026 — Вересень
  {
    id: "2026-09-1",
    sum: 1050.0,
    shop: "АТБ",
    category: "groceries",
    date: "2026-09-04",
    source: "manual",
  },
  {
    id: "2026-09-2",
    sum: 1680.0,
    shop: "ОККО",
    category: "fuel",
    date: "2026-09-14",
    source: "ai",
  },
  {
    id: "2026-09-3",
    sum: 980.6,
    shop: "Полтаваобленерго",
    category: "utilities",
    date: "2026-09-22",
    source: "manual",
  },

  // 2026 — Жовтень
  {
    id: "2026-10-1",
    sum: 1390.45,
    shop: "Сільпо",
    category: "groceries",
    date: "2026-10-03",
    source: "ai",
  },
  {
    id: "2026-10-2",
    sum: 615.0,
    shop: "Bolt",
    category: "transport",
    date: "2026-10-12",
    source: "manual",
  },
  {
    id: "2026-10-3",
    sum: 1460.0,
    shop: "Полтавагаз",
    category: "utilities",
    date: "2026-10-21",
    source: "manual",
  },

  // 2026 — Листопад
  {
    id: "2026-11-1",
    sum: 1275.3,
    shop: "Novus",
    category: "groceries",
    date: "2026-11-07",
    source: "manual",
  },
  {
    id: "2026-11-2",
    sum: 1850.0,
    shop: "WOG",
    category: "fuel",
    date: "2026-11-16",
    source: "ai",
  },
  {
    id: "2026-11-3",
    sum: 2100.0,
    shop: "Comfy",
    category: "household",
    date: "2026-11-27",
    source: "manual",
  },

  // 2026 — Грудень
  {
    id: "2026-12-1",
    sum: 840.8,
    shop: "Сільпо",
    category: "groceries",
    date: "2026-12-13",
    source: "ai",
  },
  {
    id: "2026-12-2",
    sum: 1450.0,
    shop: "ОККО",
    category: "fuel",
    date: "2026-12-14",
    source: "manual",
  },
  {
    id: "2026-12-3",
    sum: 620.32,
    shop: "Водоканал",
    category: "utilities",
    date: "2026-12-15",
    source: "manual",
  },
];
