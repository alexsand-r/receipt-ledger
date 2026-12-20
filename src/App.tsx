import { useState } from "react";

import { ExpenseCategory } from "./components/ExpenseCategory/ExpenseCategory";
import { ExpenseItem } from "./components/ExpenseItem/ExpenseItem";
import { Header } from "./components/Header/Header";
import { PeriodSummary } from "./components/PeriodSummary/PeriodSummary";
import { mockExpenses } from "./mocks/expenses";
import type { ExpenseType } from "./type/TransactionType";
import { Footer } from "./components/footer/Footer";
// import { ModalAi } from "./components/ModalAi/ModalAi";
import { ModalHand } from "./components/ModalHand/ModalHand";
import type { NewExpenseInput } from "./type/NewExpenseInput";
import { ScanReceiptAi } from "./components/ScanReceiptAi/ScanReceiptAi";

function App() {
  const [data, setData] = useState<ExpenseType[]>(mockExpenses);
  const totalSum = data.reduce((acc, item) => acc + item.sum, 0);
  const [modalVisible, setModalVisible] = useState(false);
  const [scanAiVisible, setScanAiVisible] = useState(false);

  const openModal = () => {
    setModalVisible(true);
  };
  const closeModal = () => {
    setModalVisible(false);
  };

  const openScanAi = () => {
    setScanAiVisible(true);
  };

  const closeScanAi = () => {
    setScanAiVisible(false);
  };

  const addProduct = (newExpense: NewExpenseInput) => {
    const expense: ExpenseType = {
      id: crypto.randomUUID(),
      ...newExpense,
    };

    setData((prev) => [expense, ...prev]);
  };

  return (
    <div className="min-h-dvh max-w-135 w-full mx-auto p-3 flex flex-col">
      <Header />
      <main className="flex-1 mb-6">
        <PeriodSummary totalSum={totalSum} data={data} />
        <ExpenseCategory data={data} totalSum={totalSum} />
        <ExpenseItem data={data} />
      </main>

      <Footer openModal={openModal} openScanAi={openScanAi} />
      {/* <ModalAi /> */}
      {modalVisible && (
        <ModalHand closeModal={closeModal} addProduct={addProduct} />
      )}
      {scanAiVisible && <ScanReceiptAi closeScanAi={closeScanAi} />}
    </div>
  );
}

export default App;
