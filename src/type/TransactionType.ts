// TransactionType.ts
export type ExpenseCategoryType =
  // Їжа та побут
  | "groceries" // Продукти (Сільпо, АТБ тощо)
  | "cafe" // Кафе, ресторани, доставка їжі, кава
  | "household" // Побутова хімія, товари для дому, ремонт (ті самі гвозді/рубероїд)

  // Авто та транспорт
  | "fuel" // Заправка (ОККО, WOG)
  | "auto" // Авто (СТО, мийка, запчастини, страховка)
  | "transport" // Громадський транспорт, таксі, потяги

  // Обов'язкові платежі та зв'язок
  | "utilities" // Комуналка, оренда
  | "internet" // Інтернет, ТВ
  | "phone" // Мобільний зв'язок
  | "subscriptions" // Підписки та сервіси (YouTube, iCloud, Netflix тощо)

  // Здоров'я, одяг та дозвілля
  | "health" // Аптека, лікарі, аналізи
  | "clothes" // Одяг та взуття
  | "entertainment" // Розваги, кіно, хобі, спорт

  // Запасна категорія
  | "other"; // Різне / Інше (подарунки, разові нестандартні покупки)

export type ExpenseType = {
  id: string;
  sum: number;
  shop: string;
  category: ExpenseCategoryType;
  date: string;
  source?: "manual" | "ai";
};
