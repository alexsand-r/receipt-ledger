// ExpenseCategory

export const ExpenseCategory = () => {
  return (
    <section className="bg-zinc-50/90 border border-zinc-200/70 rounded-2xl p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
          Категорії витрат
        </h2>
        <span className="text-[11px] font-medium text-zinc-600 bg-white px-2 py-0.5 rounded-md border border-zinc-200/60">
          Топ: —
        </span>
      </div>
      <div className="w-full h-2 bg-amber-400 mb-3"></div>
      <ul className="flex flex-col gap-1">
        <li className="flex items-center gap-2 justify-between">
          <span>
            <span className="inline-block mr-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-blue-500"></span>
            <span className="mr-3">Транспорт</span>
            <span className="text-zinc-400">67 %</span>
          </span>

          <span className="uppercase">400.66 uan</span>
        </li>
        <li className="flex items-center gap-2 justify-between">
          <span>
            <span className="inline-block mr-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-amber-300"></span>
            <span className="mr-3">Продукти</span>
            <span className="text-zinc-400">67 %</span>
          </span>

          <span className="uppercase">65.00 uan</span>
        </li>
      </ul>
    </section>
  );
};
