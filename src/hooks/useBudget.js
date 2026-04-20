import { useFinance } from "../context/FinanceContext";
import { useMemo } from "react";

export const useBudget = () => {
  const { transactions, budget, setBudget } = useFinance();

  const totalExpense = useMemo(
    () =>
      transactions
        .filter((t) => t.type === "expense")
        .reduce((acc, t) => acc + t.amount, 0),
    [transactions]
  );

  const totalIncome = useMemo(
    () =>
      transactions
        .filter((t) => t.type === "income")
        .reduce((acc, t) => acc + t.amount, 0),
    [transactions]
  );

  const remaining = budget - totalExpense;
  const percentage = budget > 0 ? Math.min((totalExpense / budget) * 100, 100) : 0;
  const isOverBudget = totalExpense > budget;

  const categorySpend = useMemo(() => {
    const map = {};
    transactions.forEach((t) => {
      if (t.type === "expense") {
        map[t.category] = (map[t.category] || 0) + t.amount;
      }
    });
    return Object.entries(map)
      .map(([cat, amt]) => ({ category: cat, amount: amt }))
      .sort((a, b) => b.amount - a.amount);
  }, [transactions]);

  return {
    budget,
    setBudget,
    totalExpense,
    totalIncome,
    remaining,
    percentage,
    isOverBudget,
    categorySpend,
  };
};
