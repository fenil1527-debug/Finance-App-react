import { formatCurrency } from "../utils/currencyFormatter";

const BudgetCard = ({ budget, totalExpense, remaining, percentage, isOverBudget }) => {
  // Not used as standalone anymore — kept for backward compat
  const barColor = isOverBudget
    ? "#dc2626"
    : percentage > 80
    ? "#d97706"
    : "#059669";

  return (
    <div
      className="card"
      style={{
        border: isOverBudget ? "1.5px solid #fecaca" : "1.5px solid rgba(167,139,250,0.15)",
        background: isOverBudget ? "#fff5f5" : undefined,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 16,
        }}
      >
        <div>
          <p
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "var(--text-3)",
              textTransform: "uppercase",
              letterSpacing: "0.8px",
              marginBottom: 4,
            }}
          >
            Monthly Budget
          </p>
          <p
            style={{
              fontSize: 30,
              fontWeight: 900,
              color: "var(--text-1)",
              letterSpacing: "-0.8px",
            }}
          >
            {formatCurrency(budget)}
          </p>
        </div>

        {/* Circular gauge */}
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: "50%",
            background: `conic-gradient(${barColor} ${percentage}%, #ede9fe ${percentage}%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: "50%",
              background: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontWeight: 900,
              color: barColor,
            }}
          >
            {percentage.toFixed(0)}%
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="progress-track">
        <div
          className="progress-fill"
          style={{
            width: `${Math.min(percentage, 100)}%`,
            background:
              isOverBudget
                ? "linear-gradient(90deg, #dc2626, #f87171)"
                : percentage > 80
                ? "linear-gradient(90deg, #d97706, #fbbf24)"
                : "linear-gradient(90deg, #059669, #34d399)",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: 12,
          gap: 12,
        }}
      >
        <div>
          <p
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "var(--text-3)",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              marginBottom: 2,
            }}
          >
            Spent
          </p>
          <p style={{ fontSize: 18, fontWeight: 800, color: "var(--red)" }}>
            {formatCurrency(totalExpense)}
          </p>
        </div>
        <div style={{ textAlign: "right" }}>
          <p
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "var(--text-3)",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              marginBottom: 2,
            }}
          >
            {isOverBudget ? "Over By" : "Remaining"}
          </p>
          <p
            style={{
              fontSize: 18,
              fontWeight: 800,
              color: isOverBudget ? "var(--red)" : "var(--green)",
            }}
          >
            {formatCurrency(Math.abs(remaining))}
          </p>
        </div>
      </div>

      {isOverBudget && (
        <div
          style={{
            marginTop: 12,
            padding: "10px 14px",
            background: "var(--red-bg)",
            border: "1px solid var(--red-border)",
            borderRadius: "var(--r-sm)",
            fontSize: 13,
            fontWeight: 700,
            color: "var(--red)",
          }}
        >
          ⚠️ You've exceeded your monthly budget!
        </div>
      )}
    </div>
  );
};

export default BudgetCard;
