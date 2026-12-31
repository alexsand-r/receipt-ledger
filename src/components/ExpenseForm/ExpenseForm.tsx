// ExpenseForm
import { Trash2, X, Info } from "lucide-react";
import { CATEGORY_META } from "../../type/categoryMeta";
import { useState, useEffect } from "react";
import type { ExpenseCategoryType } from "../../type/TransactionType";
import type { NewExpenseInput } from "../../type/NewExpenseInput";

interface ExpenseFormProps {
  closeModal: () => void;
  addProduct: (newExpense: NewExpenseInput) => void;
  mode?: ExpenseFormMode;
}

type ExpenseFormMode = "manual" | "ai";

const getTodayDate = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const normalizeSumInput = (raw: string): string => {
  const cleaned = raw.replace(/\s+/g, "").replace(",", ".").trim();
  if (!cleaned) return "";
  return cleaned.startsWith(".") ? `0${cleaned}` : cleaned;
};

const formatSumOnBlur = (raw: string): string => {
  const normalized = normalizeSumInput(raw);
  if (!normalized) return "";

  if (/^\d+$/.test(normalized)) {
    return `${normalized}.00`;
  }

  const match = normalized.match(/^(\d+)\.(\d*)$/);
  if (!match) {
    return raw.trim();
  }

  const [, whole, fraction] = match;
  return `${whole}.${fraction.slice(0, 2).padEnd(2, "0")}`;
};

export const ExpenseForm = ({
  closeModal,
  addProduct,
  mode,
}: ExpenseFormProps) => {
  const [sum, setSum] = useState<string>("");
  const [merchant, setMerchant] = useState<string>("");
  const [category, setCategory] = useState<ExpenseCategoryType>("groceries");
  const [date, setDate] = useState<string>(getTodayDate);

  const [sumError, setSumError] = useState<boolean>(false);
  const [merchantError, setMerchantError] = useState<boolean>(false);

  const isSumNeedsReview = mode === "ai";
  const isMerchantNeedsReview = mode === "ai";
  const isCategoryNeedsReview = mode === "ai";
  const isDateNeedsReview = mode === "ai";

  const handleDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDate(event.target.value);
  };

  const handleCategoryChange = (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    setCategory(event.target.value as ExpenseCategoryType);
  };

  const handleSumChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSum(event.target.value);
    setSumError(false);
  };

  const handleSumBlur = () => {
    setSum((prev) => formatSumOnBlur(prev));
  };

  const handleMerchantChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setMerchant(event.target.value);
    setMerchantError(false);
  };

  const submitProduct = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const normalized = normalizeSumInput(sum);
    const isValidFormat = /^\d+(\.\d+)?$/.test(normalized);

    if (!isValidFormat) {
      setSumError(true);
      return;
    }

    const formattedSum = formatSumOnBlur(normalized);
    setSum(formattedSum);

    const amount = Number(formattedSum);
    const cleanMerchant = merchant.trim();

    if (amount <= 0 || !Number.isFinite(amount)) {
      setSumError(true);
      return;
    }

    if (!cleanMerchant) {
      setMerchantError(true);
      return;
    }

    const newProduct: NewExpenseInput = {
      id: crypto.randomUUID(),
      sum: amount,
      shop: cleanMerchant,
      category,
      date,
    };

    addProduct(newProduct);
    closeModal();
  };

  const cleanForm = () => {
    setSum("");
    setMerchant("");
    setCategory("groceries");
    setDate(getTodayDate());
  };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3">
      <div className="max-h-[calc(100dvh-1.5rem)] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5 shadow-xl">
        <form onSubmit={submitProduct} className="space-y-3.5">
          {/* ----------  header --------------------- */}
          <div className="flex justify-between items-center">
            <p className="text-base font-bold text-zinc-900">
              {mode === "manual"
                ? "Нова витрата вручну"
                : "Перевірка даних чека AI"}
            </p>
            <button
              type="button"
              onClick={closeModal}
              aria-label="Закрити"
              className="cursor-pointer w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-500"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          {/* ---------------- банер ---------------------------- */}
          {mode === "ai" && (
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <div>
                AI заповнив чек. Перевірте підсвічені поля перед збереженням.
              </div>
            </div>
          )}
          {/* ------------------------------------------------------ */}
          {/* -------------------  суми витрат --------------------- */}

          <div className="grid grid-cols-3 gap-2.5">
            <div className="col-span-2">
              <div className="mb-1 flex items-center justify-between">
                <label
                  htmlFor="expense-sum"
                  className={`text-xs font-medium ${
                    sumError
                      ? "text-red-600"
                      : isSumNeedsReview
                        ? "text-amber-700"
                        : "text-zinc-500"
                  }`}
                >
                  Сума витрати
                </label>
                {sumError ? (
                  <span className="rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-semibold text-red-700">
                    Помилка
                  </span>
                ) : (
                  isSumNeedsReview && (
                    <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700">
                      Перевірте
                    </span>
                  )
                )}
              </div>

              <input
                id="expense-sum"
                value={sum}
                onChange={handleSumChange}
                onBlur={handleSumBlur}
                type="text"
                inputMode="decimal"
                required
                placeholder="0.00"
                className={`w-full rounded-xl px-3.5 py-2.5 text-base font-bold text-zinc-900 outline-none transition-colors ${
                  sumError
                    ? "border-2 border-red-500 bg-red-50/40 focus:border-red-600 focus:bg-white"
                    : isSumNeedsReview
                      ? "border-2 border-amber-400 bg-amber-50/40 focus:border-amber-500 focus:bg-white"
                      : "border border-zinc-200 bg-zinc-50 focus:border-zinc-900 focus:bg-white"
                }`}
              />

              {sumError ? (
                <p className="mt-1 text-[11px] text-red-600">
                  Введіть суму більше 0
                </p>
              ) : (
                isSumNeedsReview && (
                  <p className="mt-1 text-[11px] text-amber-700">
                    AI не розпізнав суму
                  </p>
                )
              )}
            </div>
          </div>

          {/* -------------------- end ------------------------- */}
          {/* -------------------- де купували ------------------------ */}
          <div>
            <div className="mb-1 flex items-center justify-between">
              <label
                htmlFor="expense-merchant"
                className={`text-xs font-medium ${
                  merchantError
                    ? "text-red-600"
                    : isMerchantNeedsReview
                      ? "text-amber-700"
                      : "text-zinc-500"
                }`}
              >
                Де купували (Магазин / Сервіс)
              </label>
              {merchantError ? (
                <span className="rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-semibold text-red-700">
                  Помилка
                </span>
              ) : (
                isMerchantNeedsReview && (
                  <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700">
                    Перевірте
                  </span>
                )
              )}
            </div>

            <input
              id="expense-merchant"
              value={merchant}
              onChange={handleMerchantChange}
              type="text"
              required
              placeholder="Наприклад: Сільпо, АЗС ОККО..."
              className={`w-full rounded-xl px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition-colors ${
                merchantError
                  ? "border-2 border-red-500 bg-red-50/40 focus:border-red-600 focus:bg-white"
                  : isMerchantNeedsReview
                    ? "border-2 border-amber-400 bg-amber-50/40 focus:border-amber-500 focus:bg-white"
                    : "border border-zinc-200 bg-zinc-50 focus:border-zinc-900 focus:bg-white"
              }`}
            />

            {merchantError ? (
              <p className="mt-1 text-[11px] text-red-600">
                Вкажіть магазин або сервіс
              </p>
            ) : (
              isMerchantNeedsReview && (
                <p className="mt-1 text-[11px] text-amber-700">
                  AI не розпізнав магазин
                </p>
              )
            )}
          </div>

          {/* --------------------- end --------------------- */}
          {/* ------------------- категорія ---------------------------- */}
          <div className="grid grid-cols-2 gap-2.5">
            <div
              className={`rounded-xl transition-all ${
                isCategoryNeedsReview
                  ? "border-2 border-amber-400 bg-amber-50/40 p-2"
                  : ""
              }`}
            >
              <label
                htmlFor="expense-category"
                className={`mb-1 flex items-center justify-between text-xs font-medium ${
                  isCategoryNeedsReview ? "text-amber-700" : "text-zinc-500"
                }`}
              >
                <span>Категорія</span>
                {isCategoryNeedsReview && (
                  <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700">
                    Перевірте
                  </span>
                )}
              </label>

              <select
                id="expense-category"
                value={category}
                onChange={handleCategoryChange}
                className={`w-full rounded-xl px-3 py-2.5 text-sm text-zinc-900 outline-none ${
                  isCategoryNeedsReview
                    ? "border border-amber-200 bg-white focus:border-amber-500"
                    : "border border-zinc-200 bg-zinc-50 focus:border-zinc-900 focus:bg-white"
                }`}
              >
                {Object.entries(CATEGORY_META).map(([value, { label }]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>

              {isCategoryNeedsReview && (
                <p className="mt-1 text-[11px] text-amber-700">
                  Категорія неточна
                </p>
              )}
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <label
                  htmlFor="expense-date"
                  className={`text-xs font-medium ${
                    isDateNeedsReview ? "text-amber-700" : "text-zinc-500"
                  }`}
                >
                  Дата
                </label>
                {isDateNeedsReview && (
                  <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700">
                    Перевірте
                  </span>
                )}
              </div>

              <input
                id="expense-date"
                value={date}
                onChange={handleDateChange}
                type="date"
                required
                className={`w-full rounded-xl px-3 py-2.5 text-sm text-zinc-900 outline-none transition-colors ${
                  isDateNeedsReview
                    ? "border-2 border-amber-400 bg-amber-50/40 focus:border-amber-500 focus:bg-white"
                    : "border border-zinc-200 bg-zinc-50 focus:border-zinc-900 focus:bg-white"
                }`}
              />

              {isDateNeedsReview && (
                <p className="mt-1 text-[11px] text-amber-700">
                  AI не розпізнав дату
                </p>
              )}
            </div>
          </div>

          {/* ---------------------- end ------------------------------ */}
          <div className="flex items-stretch gap-2 pt-3">
            <button
              onClick={cleanForm}
              type="button"
              aria-label="Очистити форму"
              className="cursor-pointer flex items-center justify-center rounded-xl bg-red-50 px-4 text-sm font-medium text-red-600 transition-colors hover:bg-red-100"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            <button
              type="submit"
              className="cursor-pointer flex-1 rounded-xl bg-zinc-900 px-4 py-3 text-sm font-medium text-white shadow-sm transition-all hover:bg-zinc-800 active:scale-[0.99]"
            >
              Зберегти запис
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
