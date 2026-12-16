import { useState } from "react";

import { ExpenseCategory } from "./components/ExpenseCategory/ExpenseCategory";
import { ExpenseItem } from "./components/ExpenseItem/ExpenseItem";
import { Header } from "./components/Header/Header";
import { PeriodSummary } from "./components/PeriodSummary/PeriodSummary";

function App() {
  const [totalAmount, setTotalAmount] = useState<number>(0);
  return (
    <div className="min-h-dvh max-w-135 w-full mx-auto p-3 flex flex-col">
      <Header />
      <main className="flex-1">
        <PeriodSummary />
        <ExpenseCategory />
        <ExpenseItem />
      </main>

      <footer>Футер завжди знизу картки</footer>
    </div>
  );
}

export default App;
