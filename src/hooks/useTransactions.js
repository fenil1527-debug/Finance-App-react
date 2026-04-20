import { useFinance } from "../context/FinanceContext";
import { useMemo } from "react";

export const useTransactions = () => {
  const { transactions, addTransaction, deleteTransaction, updateTransaction } =
    useFinance();

  const totalIncome = useMemo(
    () =>
      transactions
        .filter((t) => t.type === "income")
        .reduce((acc, t) => acc + t.amount, 0),
    [transactions]
  );

  const totalExpense = useMemo(
    () =>
      transactions
        .filter((t) => t.type === "expense")
        .reduce((acc, t) => acc + t.amount, 0),
    [transactions]
  );

  const netBalance = totalIncome - totalExpense;

  const categoryMap = useMemo(() => {
    const map = {};
    transactions.forEach((t) => {
      if (t.type === "expense") {
        map[t.category] = (map[t.category] || 0) + t.amount;
      }
    });
    return map;
  }, [transactions]);

  const topCategory = useMemo(() => {
    let top = "None";
    let max = 0;
    for (const cat in categoryMap) {
      if (categoryMap[cat] > max) {
        max = categoryMap[cat];
        top = cat;
      }
    }
    return top;
  }, [categoryMap]);

  const categoryData = useMemo(
    () =>
      Object.entries(categoryMap).map(([name, value]) => ({ name, value })),
    [categoryMap]
  );

  const monthlyData = useMemo(() => {
    const map = {};
    transactions.forEach((t) => {
      const date = new Date(t.date);
      const key = date.toLocaleDateString("en-IN", {
        month: "short",
        year: "2-digit",
      });
      if (!map[key]) map[key] = { month: key, income: 0, expense: 0 };
      if (t.type === "income") map[key].income += t.amount;
      else map[key].expense += t.amount;
    });
    return Object.values(map).slice(-6);
  }, [transactions]);

  const recurringTransactions = useMemo(
    () => transactions.filter((t) => t.recurring),
    [transactions]
  );

  return {
    transactions,
    totalIncome,
    totalExpense,
    netBalance,
    categoryMap,
    topCategory,
    categoryData,
    monthlyData,
    recurringTransactions,
    addTransaction,
    deleteTransaction,
    updateTransaction,
  };
};
