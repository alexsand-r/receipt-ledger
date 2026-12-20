// Footer.tsx
import { ScanLine, Plus } from "lucide-react";

interface FooterProps {
  openModal: () => void;
  openScanAi: () => void;
}

export const Footer = ({ openModal, openScanAi }: FooterProps) => {
  return (
    <section className="mb-5">
      <div className="w-full h-0.5 bg-gray-400 mb-4"></div>
      <div className="flex gap-3 justify-center">
        <button
          onClick={openScanAi}
          type="button"
          className="flex-1 py-3.5 px-4 bg-zinc-900 hover:bg-zinc-800 active:scale-[0.98] transition-all text-white rounded-2xl font-medium text-sm flex items-center justify-center gap-2 shadow-sm cursor-pointer"
        >
          <ScanLine className="w-4 h-4 text-emerald-400" />
          Скан чека AI
        </button>
        <button
          onClick={openModal}
          type="button"
          className="py-3.5 px-4 bg-zinc-100 hover:bg-zinc-200/80 active:scale-[0.98] transition-all text-zinc-900 rounded-2xl font-medium text-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />В ручну
        </button>
      </div>
    </section>
  );
};
