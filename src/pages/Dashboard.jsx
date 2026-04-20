import { useTransactions } from "../hooks/useTransactions";
import { useBudget } from "../hooks/useBudget";
import { useCurrency } from "../hooks/useCurrency";
import { SpendingPieChart, IncomeExpenseBarChart } from "../components/Charts";
import { formatCurrency } from "../utils/currencyFormatter";
import { Link } from "react-router-dom";
import { useState } from "react";

const CURRENCIES = ["INR", "USD", "EUR", "GBP", "JPY", "AED"];

const Dashboard = () => {
  const { totalIncome, totalExpense, netBalance, topCategory, categoryData, monthlyData, transactions } =
    useTransactions();
  const { percentage, isOverBudget, budget } = useBudget();
  const { selectedCurrency, setSelectedCurrency, format, loading } = useCurrency();
  const [showCC, setShowCC] = useState(false);

  const recent = transactions.slice(0, 5);

  return (
    <div className="page-wrap">
      {/* Hero */}
      <div className="page-hero" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div className="page-eyebrow">📊 Overview</div>
          <h1 className="page-title">
            Your <span>Financial</span> Dashboard
          </h1>
          <p className="page-sub">Everything you need to track your money — at a glance</p>
        </div>
        <div style={{ position: "relative", flexShrink: 0 }}>
          <button className="currency-btn" id="currency-toggle" onClick={() => setShowCC((v) => !v)}>
            🌐 {selectedCurrency}
            {loading && <span className="spinner" />}
          </button>
          {showCC && (
            <div
              style={{
                position: "absolute",
                top: "calc(100% + 8px)",
                right: 0,
                background: "var(--surface)",
                border: "1.5px solid rgba(167,139,250,0.25)",
                borderRadius: "var(--r)",
                padding: 8,
                zIndex: 300,
                display: "flex",
                flexDirection: "column",
                gap: 3,
                minWidth: 110,
                boxShadow: "var(--shadow-lg)",
              }}
            >
              {CURRENCIES.map((c) => (
                <button
                  key={c}
                  className="btn btn-ghost btn-sm"
                  style={
                    selectedCurrency === c
                      ? { color: "var(--grad-1)", background: "var(--surface-3)", borderRadius: "var(--r-sm)" }
                      : { borderRadius: "var(--r-sm)" }
                  }
                  onClick={() => { setSelectedCurrency(c); setShowCC(false); }}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card income">
          <div className="stat-emoji">💰</div>
          <div className="stat-label">Total Income</div>
          <div className="stat-value">{format(totalIncome)}</div>
          <div className="stat-sub">{transactions.filter((t) => t.type === "income").length} transactions</div>
        </div>
        <div className="stat-card expense">
          <div className="stat-emoji">💸</div>
          <div className="stat-label">Total Expenses</div>
          <div className="stat-value">{format(totalExpense)}</div>
          <div className="stat-sub">{transactions.filter((t) => t.type === "expense").length} transactions</div>
        </div>
        <div className="stat-card balance">
          <div className="stat-emoji">⚖️</div>
          <div className="stat-label">Net Balance</div>
          <div className="stat-value">{format(netBalance)}</div>
          <div className="stat-sub">Budget {percentage.toFixed(1)}% used</div>
        </div>
        <div className="stat-card category">
          <div className="stat-emoji">🏆</div>
          <div className="stat-label">Top Category</div>
          <div className="stat-value" style={{ fontSize: 22 }}>{topCategory}</div>
          <div className="stat-sub">Highest spend area</div>
        </div>
      </div>

      {/* Charts */}
      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">Spending by Category</h3>
            <span className="chart-badge">Pie</span>
          </div>
          {categoryData.length > 0 ? (
            <SpendingPieChart data={categoryData} />
          ) : (
            <div className="empty-state">
              <span className="empty-icon">📊</span>
              <p className="empty-title">No expense data</p>
              <p className="empty-sub">Add an expense to see your breakdown</p>
            </div>
          )}
        </div>
        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">Income vs Expense</h3>
            <span className="chart-badge">Monthly</span>
          </div>
          {monthlyData.length > 0 ? (
            <IncomeExpenseBarChart data={monthlyData} />
          ) : (
            <div className="empty-state">
              <span className="empty-icon">📈</span>
              <p className="empty-title">No data yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Budget strip */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div>
            <p style={{ fontWeight: 800, fontSize: 15, color: "var(--text-1)" }}>Monthly Budget</p>
            <p style={{ fontSize: 12, color: "var(--text-3)", fontWeight: 500, marginTop: 2 }}>
              {formatCurrency(totalExpense)} spent of {formatCurrency(budget)}
            </p>
          </div>
          <Link to="/budget" className="btn btn-outline btn-sm">Manage →</Link>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${Math.min(percentage, 100)}%`,
              background: isOverBudget
                ? "linear-gradient(90deg, #dc2626, #f87171)"
                : percentage > 80
                ? "linear-gradient(90deg, #d97706, #fbbf24)"
                : "linear-gradient(90deg, #059669, #34d399)",
            }}
          />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: "var(--red)" }}>{percentage.toFixed(1)}% used</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: "var(--green)" }}>
            {formatCurrency(Math.max(budget - totalExpense, 0))} left
          </span>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ fontWeight: 800, fontSize: 16, color: "var(--text-1)" }}>Recent Transactions</h3>
          <Link to="/transactions" className="btn btn-outline btn-sm">View All →</Link>
        </div>
        {recent.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">📋</span>
            <p className="empty-title">No transactions yet</p>
            <p className="empty-sub">Start by adding your first transaction</p>
            <Link to="/transactions/new" className="btn btn-brand" style={{ marginTop: 16 }}>
              + Add Transaction
            </Link>
          </div>
        ) : (
          <div className="tx-list">
            {recent.map((t) => (
              <div
                key={t.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "11px 0",
                  borderBottom: "1px solid rgba(167,139,250,0.1)",
                }}
              >
                <div
                  className="tx-icon"
                  style={{ background: t.type === "income" ? "var(--green-bg)" : "var(--red-bg)" }}
                >
                  {t.type === "income" ? "💰" : "💸"}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 700, fontSize: 14, color: "var(--text-1)" }}>{t.title}</p>
                  <p style={{ fontWeight: 500, fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>{t.category}</p>
                </div>
                <p
                  style={{
                    fontWeight: 800,
                    fontSize: 15,
                    color: t.type === "income" ? "var(--green)" : "var(--red)",
                  }}
                >
                  {t.type === "income" ? "+" : "−"}{formatCurrency(t.amount)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;