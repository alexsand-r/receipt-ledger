// ModalHand
import { Trash2, X } from "lucide-react";
import { CATEGORY_META } from "../../type/categoryMeta";
import { useState } from "react";
import type { ExpenseCategoryType } from "../../type/TransactionType";
import type { NewExpenseInput } from "../../type/NewExpenseInput";
import { useEffect } from "react";

interface ModalHandProps {
  closeModal: () => void;
  addProduct: (newExpense: NewExpenseInput) => void;
}

export const ModalHand = ({ closeModal, addProduct }: ModalHandProps) => {
  const [sum, setSum] = useState<string>("");
  const [merchant, setMerchant] = useState<string>("");
  const [category, setCategory] = useState<ExpenseCategoryType>("groceries");
  const [date, setDate] = useState<string>(
    () => new Date().toISOString().split("T")[0],
  );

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
  };
  const handleMerchantChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setMerchant(event.target.value);
  };

  const submitProduct = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const amount = Number(sum.replace(",", ".").trim());
    const cleanMerchant = merchant.trim();

    if (!Number.isFinite(amount) || amount <= 0 || !cleanMerchant || !date) {
      return;
    }

    const newProduct = {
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
    setDate("");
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
      <div className="w-full max-w-md bg-white p-5 shadow-xl">
        <form onSubmit={submitProduct} className="space-y-3.5">
          <div className="flex justify-between items-center">
            <p className="text-base font-bold text-zinc-900">
              Нова витрата вручну
            </p>
            <button
              type="button"
              onClick={closeModal}
              className="cursor-pointer w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-500"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            <div className="col-span-2">
              <label className="mb-1 block text-xs font-medium text-zinc-500">
                Сума витрати
              </label>
              <input
                value={sum}
                onChange={handleSumChange}
                type="number"
                step="0.01"
                min="0.01"
                required
                placeholder="0.00"
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-base font-bold text-zinc-900 outline-none transition-colors focus:border-zinc-900 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-500">
              Де купували (Магазин / Сервіс)
            </label>
            <input
              value={merchant}
              onChange={handleMerchantChange}
              type="text"
              required
              placeholder="Наприклад: Сільпо, АЗС ОККО..."
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition-colors focus:border-zinc-900 focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl transition-all">
              <label className="mb-1 flex items-center justify-between text-xs font-medium text-zinc-500">
                <span>Категорія</span>
              </label>
              <select
                value={category}
                onChange={handleCategoryChange}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-900 outline-none focus:border-zinc-900 focus:bg-white"
              >
                {Object.entries(CATEGORY_META).map(([value, { label }]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-500">
                Дата
              </label>
              <input
                value={date}
                onChange={handleDateChange}
                type="date"
                required
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-900 outline-none focus:border-zinc-900 focus:bg-white"
              />
            </div>
          </div>

          <div className="flex items-stretch gap-2 pt-3">
            <button
              onClick={cleanForm}
              type="button"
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
