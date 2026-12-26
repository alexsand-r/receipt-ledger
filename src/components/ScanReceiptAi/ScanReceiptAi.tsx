// ScanReceiptAi
import { Camera, Image, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Spinner } from "../Spinner/Spinner";
import type { ChangeEvent } from "react";

interface ScanReceiptAiProps {
  closeScanAi: () => void;
}

export const ScanReceiptAi = ({ closeScanAi }: ScanReceiptAiProps) => {
  const [isScanning, setIsScanning] = useState(false);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (isScanning) {
      return;
    }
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
      <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl">
        <div className="space-y-3.5">
          <div className="flex items-center justify-between">
            <p className="text-base font-bold text-zinc-900">Скан чека</p>
            <button
              type="button"
              onClick={closeScanAi}
              aria-label="Закрити"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-zinc-100 text-zinc-500 transition-colors hover:bg-zinc-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          {isScanning ? (
            <div className="flex justify-center items-center min-h-60">
              <Spinner />
            </div>
          ) : (
            <>
              {/* Основний сценарій: одразу камера */}
              <label
                htmlFor="receipt-camera-input"
                className="block cursor-pointer rounded-2xl border-2 border-dashed border-zinc-300 bg-zinc-50/50 p-6 text-center transition-colors hover:border-zinc-900 active:border-zinc-900"
              >
                <input
                  type="file"
                  id="receipt-camera-input"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                />
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-800 shadow-sm">
                  <Camera className="h-6 w-6" />
                </div>
                <div className="text-sm font-semibold text-zinc-900">
                  Сфотографувати чек
                </div>
                <div className="mt-1 text-xs text-zinc-500">
                  Одразу відкриє камеру телефону
                </div>
              </label>

              {/* Запасний сценарій: галерея або скріншот */}
              <label
                htmlFor="receipt-gallery-input"
                className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50 active:bg-zinc-100"
              >
                <input
                  type="file"
                  id="receipt-gallery-input"
                  accept="image/*"
                  className="hidden"
                />
                <Image className="h-4 w-4 text-zinc-600" />
                <span>Вибрати з галереї</span>
              </label>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
