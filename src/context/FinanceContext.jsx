import { createContext, useContext, useEffect, useState } from "react";

const FinanceContext = createContext();

export const useFinance = () => useContext(FinanceContext);

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    try {
      const data = localStorage.getItem("finance_transactions");
      return data ? JSON.parse(data) : sampleTransactions;
    } catch {
      return sampleTransactions;
    }
  });

  const [budget, setBudget] = useState(() => {
    try {
      const data = localStorage.getItem("finance_budget");
      return data ? JSON.parse(data) : 50000;
    } catch {
      return 50000;
    }
  });

  useEffect(() => {
    localStorage.setItem("finance_transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("finance_budget", JSON.stringify(budget));
  }, [budget]);

  const addTransaction = (transaction) => {
    setTransactions((prev) => [transaction, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const updateTransaction = (updated) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === updated.id ? updated : t))
    );
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        budget,
        setBudget,
        addTransaction,
        deleteTransaction,
        updateTransaction,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

const sampleTransactions = [
  {
    id: "s1",
    title: "Monthly Salary",
    amount: 65000,
    category: "Salary",
    type: "income",
    date: new Date(2026, 3, 1).toISOString(),
    notes: "April salary",
    recurring: true,
  },
  {
    id: "s2",
    title: "Netflix Subscription",
    amount: 649,
    category: "Subscriptions",
    type: "expense",
    date: new Date(2026, 3, 2).toISOString(),
    notes: "Monthly plan",
    recurring: true,
  },
  {
    id: "s3",
    title: "Apartment Rent",
    amount: 15000,
    category: "Rent",
    type: "expense",
    date: new Date(2026, 3, 3).toISOString(),
    notes: "April rent",
    recurring: true,
  },
  {
    id: "s4",
    title: "Grocery Shopping",
    amount: 2400,
    category: "Food",
    type: "expense",
    date: new Date(2026, 3, 5).toISOString(),
    notes: "Big Bazaar",
    recurring: false,
  },
  {
    id: "s5",
    title: "Freelance Project",
    amount: 18000,
    category: "Freelance",
    type: "income",
    date: new Date(2026, 3, 6).toISOString(),
    notes: "UI design project",
    recurring: false,
  },
  {
    id: "s6",
    title: "Gym Membership",
    amount: 1500,
    category: "Health",
    type: "expense",
    date: new Date(2026, 3, 7).toISOString(),
    notes: "Monthly gym",
    recurring: true,
  },
  {
    id: "s7",
    title: "Electricity Bill",
    amount: 1200,
    category: "Utilities",
    type: "expense",
    date: new Date(2026, 3, 8).toISOString(),
    notes: "April bill",
    recurring: true,
  },
  {
    id: "s8",
    title: "Amazon Shopping",
    amount: 3500,
    category: "Shopping",
    type: "expense",
    date: new Date(2026, 3, 10).toISOString(),
    notes: "Books and accessories",
    recurring: false,
  },
  {
    id: "s9",
    title: "Movie Night",
    amount: 800,
    category: "Entertainment",
    type: "expense",
    date: new Date(2026, 3, 12).toISOString(),
    notes: "Tickets + popcorn",
    recurring: false,
  },
  {
    id: "s10",
    title: "Zomato Orders",
    amount: 1800,
    category: "Food",
    type: "expense",
    date: new Date(2026, 3, 14).toISOString(),
    notes: "Food delivery",
    recurring: false,
  },
  {
    id: "s11",
    title: "Cab Travel",
    amount: 950,
    category: "Travel",
    type: "expense",
    date: new Date(2026, 3, 15).toISOString(),
    notes: "Office commute",
    recurring: false,
  },
  {
    id: "s12",
    title: "Doctor Consultation",
    amount: 600,
    category: "Health",
    type: "expense",
    date: new Date(2026, 3, 16).toISOString(),
    notes: "",
    recurring: false,
  },
];