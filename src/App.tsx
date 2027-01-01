import { useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";

import { Header } from "./components/Header/Header";
import { Footer } from "./components/footer/Footer";
import { ScanReceiptAi } from "./components/ScanReceiptAi/ScanReceiptAi";
import { ExpenseForm } from "./components/ExpenseForm/ExpenseForm";
import { HomePage } from "./components/HomePage/HomePage";
import { StatsYearsPage } from "./components/StatsYearsPage/StatsYearsPage";
import { StatsMonthsPage } from "./components/StatsMonthsPage/StatsMonthsPage";
import { StatsMonthExpensesPage } from "./components/StatsMonthExpensesPage/StatsMonthExpensesPage";
import { mockExpenses } from "./mocks/expenses";
import type { ExpenseType } from "./type/TransactionType";
import type { NewExpenseInput } from "./type/NewExpenseInput";
import type { AiDraft } from "./type/AiDraft";

function App() {
  const [data, setData] = useState<ExpenseType[]>(mockExpenses);
  const [modalVisible, setModalVisible] = useState(false);
  const [scanAiVisible, setScanAiVisible] = useState(false);
  const [isDraft, setIsDraft] = useState<AiDraft | null>(null);

  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  const now = new Date();
  const currentYearMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

  const openModal = () => setModalVisible(true);
  const closeModalManual = () => setModalVisible(false);
  const closeModalAi = () => setIsDraft(null);
  const openScanAi = () => setScanAiVisible(true);
  const closeScanAi = () => setScanAiVisible(false);

  const addProduct = (newExpense: NewExpenseInput) => {
    const expense: ExpenseType = { ...newExpense };
    setData((prev) => [expense, ...prev]);
  };

  const currentMonthExpenses = data.filter(
    (item) => item.date.slice(0, 7) === currentYearMonth,
  );

  const totalSum = currentMonthExpenses.reduce(
    (acc, item) => acc + item.sum,
    0,
  );

  return (
    <div className="min-h-dvh flex flex-col">
      {/* Шапка на всю ширину екрана */}
      <div className="sticky top-0 z-10 w-full bg-emerald-50/80 border-b border-emerald-200/80">
        <div className="max-w-135 w-full mx-auto px-3 py-2">
          <Header />
        </div>
      </div>

      {/* Основний контент у межах max-w-135 */}
      <div className="flex-1 max-w-135 w-full mx-auto p-3 flex flex-col">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage data={currentMonthExpenses} totalSum={totalSum} />
            }
          />
          <Route path="/stats" element={<StatsYearsPage data={data} />} />
          <Route
            path="/stats/:year"
            element={<StatsMonthsPage data={data} />}
          />
          <Route
            path="/stats/:year/:month"
            element={<StatsMonthExpensesPage data={data} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {isHomePage && <Footer openModal={openModal} openScanAi={openScanAi} />}
      </div>

      {modalVisible && (
        <ExpenseForm
          mode="manual"
          closeModal={closeModalManual}
          addProduct={addProduct}
        />
      )}
      {isDraft && (
        <ExpenseForm
          mode="ai"
          closeModal={closeModalAi}
          addProduct={addProduct}
        />
      )}
      {scanAiVisible && <ScanReceiptAi closeScanAi={closeScanAi} />}
    </div>
  );
}

export default App;
