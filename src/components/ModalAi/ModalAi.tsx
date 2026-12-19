// Modal.tsx

import { Info, Trash2 } from "lucide-react";

export const ModalAi = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3">
      <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl">
        <form className="space-y-3.5">
          <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <div>
              AI розпізнав чек. Перевірте підсвічене поле перед збереженням.
            </div>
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
                <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700">
                  Перевірте
                </span>
              </label>
              <select className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-900 outline-none focus:border-zinc-900 focus:bg-white">
                <option value="Продукти">Продукти</option>
                <option value="Транспорт">Транспорт</option>
                <option value="Кафе та кава">Кафе та кава</option>
                <option value="Здоров'я">Здоров'я</option>
                <option value="Покупки">Покупки</option>
                <option value="Інше">Інше</option>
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
              className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600 transition-colors hover:bg-red-100"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            <button
              type="submit"
              className="flex-1 rounded-xl bg-zinc-900 px-4 py-3 text-sm font-medium text-white shadow-sm transition-all hover:bg-zinc-800 active:scale-[0.99]"
            >
              Зберегти запис
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
