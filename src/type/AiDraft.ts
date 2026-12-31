import type { ExpenseType } from "./TransactionType";

export type AiDraft = {
  sum?: number;
  shop?: string;
  category?: ExpenseType["category"];
  date?: string;
  needsReview?: Partial<
    Record<"sum" | "merchant" | "category" | "date", boolean>
  >;
};
