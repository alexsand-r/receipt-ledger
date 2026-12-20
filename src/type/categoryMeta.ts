// categoryMeta.ts

import type { LucideIcon } from "lucide-react";
import {
  Car,
  Clapperboard,
  Coffee,
  Fuel,
  HeartPulse,
  Home,
  MoreHorizontal,
  Phone,
  Repeat,
  Shirt,
  ShoppingCart,
  TrainFront,
  Tv,
  Zap,
} from "lucide-react";
import type { ExpenseCategoryType } from "./TransactionType";

export const CATEGORY_META: Record<
  ExpenseCategoryType,
  { label: string; dotClass: string; icon: LucideIcon }
> = {
  groceries: {
    label: "Продукти",
    dotClass: "bg-emerald-500",
    icon: ShoppingCart,
  },
  cafe: { label: "Кафе та кава", dotClass: "bg-amber-500", icon: Coffee },
  household: {
    label: "Побутова хімія та дім",
    dotClass: "bg-orange-500",
    icon: Home,
  },
  fuel: { label: "Пальне", dotClass: "bg-blue-500", icon: Fuel },
  auto: { label: "Авто", dotClass: "bg-sky-500", icon: Car },
  transport: {
    label: "Транспорт",
    dotClass: "bg-indigo-500",
    icon: TrainFront,
  },
  utilities: { label: "Комуналка", dotClass: "bg-yellow-500", icon: Zap },
  internet: { label: "Інтернет та ТВ", dotClass: "bg-cyan-500", icon: Tv },
  phone: { label: "Зв'язок", dotClass: "bg-teal-500", icon: Phone },
  subscriptions: { label: "Підписки", dotClass: "bg-violet-500", icon: Repeat },
  health: { label: "Здоров'я", dotClass: "bg-rose-500", icon: HeartPulse },
  clothes: { label: "Одяг", dotClass: "bg-pink-500", icon: Shirt },
  entertainment: {
    label: "Дозвілля",
    dotClass: "bg-fuchsia-500",
    icon: Clapperboard,
  },
  other: { label: "Інше", dotClass: "bg-zinc-400", icon: MoreHorizontal },
};
