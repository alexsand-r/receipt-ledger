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

function App() {
  const [data, setData] = useState<ExpenseType[]>(mockExpenses);
  const totalSum = data.reduce((acc, item) => acc + item.sum, 0);
  const [modalVisible, setModalVisible] = useState(false);

  const openModal = () => {
    setModalVisible(true);
  };
  const closeModal = () => {
    setModalVisible(false);
  };
  // setData((prev) => [newExpense, ...prev, ]);

  return (
    <div className="min-h-dvh max-w-135 w-full mx-auto p-3 flex flex-col">
      <Header />
      <main className="flex-1 mb-6">
        <PeriodSummary totalSum={totalSum} data={data} />
        <ExpenseCategory data={data} totalSum={totalSum} />
        <ExpenseItem />
      </main>

      <Footer openModal={openModal} />
      {/* <ModalAi /> */}
      {modalVisible && <ModalHand closeModal={closeModal} />}
    </div>
  );
}

export default App;
