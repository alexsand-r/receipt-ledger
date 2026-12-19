// ModalHand
import { Info, Trash2 } from "lucide-react";
import { CATEGORY_META } from "../../type/categoryMeta";

interface ModalHandProps {
  closeModal: () => void;
}

export const ModalHand = ({ closeModal }: ModalHandProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3">
      <div className="w-full max-w-md bg-white p-5 shadow-xl">
        <form className="space-y-3.5">
          <div className="flex justify-between items-center">
            <p className="text-base font-bold text-zinc-900">
              Нова витрата вручну
            </p>
            <button
              onClick={closeModal}
              className="cursor-pointer w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-500"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                data-lucide="x"
                aria-hidden="true"
                className="lucide lucide-x w-4 h-4"
              >
                <path d="M18 6 6 18"></path>
                <path d="m6 6 12 12"></path>
              </svg>
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            <div className="col-span-2">
              <label className="mb-1 block text-xs font-medium text-zinc-500">
                Сума витрати
              </label>
              <input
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
              <select className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-900 outline-none focus:border-zinc-900 focus:bg-white">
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
                type="date"
                required
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-900 outline-none focus:border-zinc-900 focus:bg-white"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-3">
            <button
              type="button"
              className="cursor-pointer rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600 transition-colors hover:bg-red-100"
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
