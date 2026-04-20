import { useState } from "react";
import { useBudget } from "../hooks/useBudget";
import { formatCurrency, CHART_COLORS } from "../utils/currencyFormatter";
import { toast } from "react-toastify";

const Budget = () => {
  const {
    budget, setBudget, totalExpense, totalIncome,
    remaining, percentage, isOverBudget, categorySpend,
  } = useBudget();

  const [inputValue, setInputValue] = useState(budget);
  const maxSpend = categorySpend[0]?.amount || 1;

  const handleSet = () => {
    const val = Number(inputValue);
    if (!val || val <= 0) { toast.error("Enter a valid budget"); return; }
    setBudget(val);
    toast.success(`Budget set to ${formatCurrency(val)} 🎯`);
  };

  const barColor = isOverBudget
    ? "linear-gradient(90deg, #dc2626, #f87171)"
    : percentage > 80
    ? "linear-gradient(90deg, #d97706, #fbbf24)"
    : "linear-gradient(90deg, #059669, #34d399)";

  return (
    <div className="page-wrap">
      <div className="page-hero">
        <div className="page-eyebrow">💸 Budget Management</div>
        <h1 className="page-title">Monthly <span>Budget</span></h1>
        <p className="page-sub">Set limits and track your spending habits</p>
      </div>

      {/* Hero Budget Card */}
      <div className="budget-hero" style={{ marginBottom: 24 }}>
        <div style={{ position: "relative", zIndex: 1 }}>
          <p style={{ fontSize: 12, fontWeight: 700, opacity: 0.8, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 6 }}>
            Monthly Budget
          </p>
          <div className="budget-amount">{formatCurrency(budget)}</div>

          <div style={{ margin: "20px 0" }}>
            <div
              style={{
                height: 12,
                background: "rgba(255,255,255,0.2)",
                borderRadius: 99,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${Math.min(percentage, 100)}%`,
                  background: "rgba(255,255,255,0.9)",
                  borderRadius: 99,
                  transition: "width 0.6s ease",
                }}
              />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
              <span style={{ fontSize: 13, fontWeight: 700, opacity: 0.85 }}>
                {percentage.toFixed(1)}% spent
              </span>
              <span style={{ fontSize: 13, fontWeight: 700, opacity: 0.85 }}>
                {isOverBudget ? `⚠️ Over by ${formatCurrency(totalExpense - budget)}` : `${formatCurrency(remaining)} left`}
              </span>
            </div>
          </div>

          <div style={{ display: "flex", gap: 24 }}>
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, opacity: 0.7, textTransform: "uppercase", letterSpacing: "0.5px" }}>Spent</p>
              <p style={{ fontSize: 22, fontWeight: 900 }}>{formatCurrency(totalExpense)}</p>
            </div>
            <div style={{ width: 1, background: "rgba(255,255,255,0.2)" }} />
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, opacity: 0.7, textTransform: "uppercase", letterSpacing: "0.5px" }}>Income</p>
              <p style={{ fontSize: 22, fontWeight: 900 }}>{formatCurrency(totalIncome)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Set Budget */}
      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ fontWeight: 800, fontSize: 16, color: "var(--text-1)", marginBottom: 16 }}>⚙️ Edit Budget</h3>
        <div style={{ display: "flex", gap: 12, alignItems: "flex-end" }}>
          <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
            <label className="form-label" htmlFor="budget-input">Monthly Budget (₹)</label>
            <input
              id="budget-input"
              className="form-control"
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="e.g. 50000"
            />
          </div>
          <button id="set-budget-btn" className="btn btn-brand" onClick={handleSet} style={{ paddingTop: 12, paddingBottom: 12 }}>
            Set Budget
          </button>
        </div>
        <p style={{ fontSize: 12, color: "var(--text-3)", marginTop: 10, fontWeight: 500 }}>
          💡 Your monthly income is {formatCurrency(totalIncome)}. A healthy budget is 70–80% of income.
        </p>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ marginBottom: 24 }}>
        <div className="stat-card income">
          <div className="stat-emoji">💰</div>
          <div className="stat-label">Income</div>
          <div className="stat-value">{formatCurrency(totalIncome)}</div>
        </div>
        <div className="stat-card expense">
          <div className="stat-emoji">💸</div>
          <div className="stat-label">Spent</div>
          <div className="stat-value">{formatCurrency(totalExpense)}</div>
        </div>
        <div className="stat-card balance">
          <div className="stat-emoji">🎯</div>
          <div className="stat-label">Budget Used</div>
          <div className="stat-value">{percentage.toFixed(1)}%</div>
        </div>
        <div className="stat-card category">
          <div className="stat-emoji">💵</div>
          <div className="stat-label">{isOverBudget ? "Over By" : "Remaining"}</div>
          <div className="stat-value">{formatCurrency(Math.abs(remaining))}</div>
        </div>
      </div>

      {/* Category Breakdown */}
      {categorySpend.length > 0 && (
        <div className="card">
          <h3 style={{ fontWeight: 800, fontSize: 16, color: "var(--text-1)", marginBottom: 20 }}>
            📊 Spending Breakdown
          </h3>
          {categorySpend.map((item, idx) => {
            const pct = Math.min((item.amount / budget) * 100, 100);
            const color = CHART_COLORS[idx % CHART_COLORS.length];
            return (
              <div key={item.category} className="budget-row">
                <div className="budget-row-label">{item.category}</div>
                <div className="budget-row-bar">
                  <div
                    className="budget-row-fill"
                    style={{ width: `${(item.amount / maxSpend) * 100}%`, background: color }}
                  />
                </div>
                <div className="budget-row-amount">{formatCurrency(item.amount)}</div>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    color,
                    minWidth: 44,
                    textAlign: "right",
                    opacity: 0.9,
                  }}
                >
                  {pct.toFixed(1)}%
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Budget;