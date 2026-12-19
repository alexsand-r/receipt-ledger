// categoryMeta.ts

import type { ExpenseCategoryType } from "./TransactionType";

export const CATEGORY_META: Record<
  ExpenseCategoryType,
  { label: string; dotClass: string }
> = {
  groceries: { label: "Продукти", dotClass: "bg-emerald-500" },
  cafe: { label: "Кафе та кава", dotClass: "bg-amber-500" },
  household: { label: "Побутова хімія та дім", dotClass: "bg-orange-500" },
  fuel: { label: "Пальне", dotClass: "bg-blue-500" },
  auto: { label: "Авто", dotClass: "bg-sky-500" },
  transport: { label: "Транспорт", dotClass: "bg-indigo-500" },
  utilities: { label: "Комуналка", dotClass: "bg-yellow-500" },
  internet: { label: "Інтернет та ТВ", dotClass: "bg-cyan-500" },
  phone: { label: "Зв'язок", dotClass: "bg-teal-500" },
  subscriptions: { label: "Підписки", dotClass: "bg-violet-500" },
  health: { label: "Здоров'я", dotClass: "bg-rose-500" },
  clothes: { label: "Одяг", dotClass: "bg-pink-500" },
  entertainment: { label: "Дозвілля", dotClass: "bg-fuchsia-500" },
  other: { label: "Інше", dotClass: "bg-zinc-400" },
};
