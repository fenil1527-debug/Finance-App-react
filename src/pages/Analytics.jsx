import { useTransactions } from "../hooks/useTransactions";
import {
  SpendingPieChart,
  IncomeExpenseBarChart,
  MonthlyTrendLineChart,
} from "../components/Charts";
import { formatCurrency, CHART_COLORS, getCategoryEmoji } from "../utils/currencyFormatter";

const Analytics = () => {
  const {
    totalIncome, totalExpense, netBalance, categoryData,
    monthlyData, transactions, recurringTransactions,
  } = useTransactions();

  const savingsRate =
    totalIncome > 0 ? (((totalIncome - totalExpense) / totalIncome) * 100).toFixed(1) : 0;

  const srColor =
    Number(savingsRate) >= 20 ? "var(--green)" : Number(savingsRate) > 0 ? "var(--amber)" : "var(--red)";

  return (
    <div className="page-wrap">
      <div className="page-hero">
        <div className="page-eyebrow">📈 Insights</div>
        <h1 className="page-title">Financial <span>Analytics</span></h1>
        <p className="page-sub">Understand your money patterns in depth</p>
      </div>

      {/* KPI row */}
      <div className="stats-grid" style={{ marginBottom: 28 }}>
        <div className="stat-card income">
          <div className="stat-emoji">📈</div>
          <div className="stat-label">Total Income</div>
          <div className="stat-value">{formatCurrency(totalIncome)}</div>
        </div>
        <div className="stat-card expense">
          <div className="stat-emoji">📉</div>
          <div className="stat-label">Total Expenses</div>
          <div className="stat-value">{formatCurrency(totalExpense)}</div>
        </div>
        <div className="stat-card balance">
          <div className="stat-emoji">💰</div>
          <div className="stat-label">Net Savings</div>
          <div className="stat-value">{formatCurrency(Math.abs(netBalance))}</div>
        </div>
        <div className="stat-card category">
          <div className="stat-emoji">💹</div>
          <div className="stat-label">Savings Rate</div>
          <div className="stat-value">{savingsRate}%</div>
        </div>
      </div>

      {/* Charts row 1 */}
      <div className="charts-grid" style={{ marginBottom: 20 }}>
        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">Spending by Category</h3>
            <span className="chart-badge">Pie Chart</span>
          </div>
          {categoryData.length > 0 ? (
            <SpendingPieChart data={categoryData} />
          ) : (
            <div className="empty-state">
              <span className="empty-icon">📊</span>
              <p className="empty-title">No expense data</p>
            </div>
          )}
        </div>
        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">Monthly Spending Trend</h3>
            <span className="chart-badge">Line Chart</span>
          </div>
          {monthlyData.length > 0 ? (
            <MonthlyTrendLineChart data={monthlyData} />
          ) : (
            <div className="empty-state">
              <span className="empty-icon">📈</span>
              <p className="empty-title">No monthly data</p>
            </div>
          )}
        </div>
      </div>

      {/* Full-width bar */}
      <div className="chart-card" style={{ marginBottom: 20 }}>
        <div className="chart-header">
          <h3 className="chart-title">Income vs Expense by Month</h3>
          <span className="chart-badge">Bar Chart</span>
        </div>
        {monthlyData.length > 0 ? (
          <IncomeExpenseBarChart data={monthlyData} />
        ) : (
          <div className="empty-state">
            <span className="empty-icon">📊</span>
            <p className="empty-title">No data yet</p>
          </div>
        )}
      </div>

      {/* Savings Rate Card */}
      <div
        style={{
          marginBottom: 20,
          padding: "24px 28px",
          background: "linear-gradient(135deg, var(--surface-2), var(--surface-3))",
          border: "1.5px solid rgba(167,139,250,0.2)",
          borderRadius: "var(--r-lg)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
          flexWrap: "wrap",
        }}
      >
        <div>
          <p style={{ fontWeight: 900, fontSize: 18, color: "var(--text-1)", letterSpacing: "-0.3px" }}>
            Your Savings Rate
          </p>
          <p style={{ fontSize: 13, color: "var(--text-3)", fontWeight: 500, marginTop: 4 }}>
            {Number(savingsRate) >= 20
              ? "🟢 Excellent! You're saving more than 20% of your income."
              : Number(savingsRate) > 0
              ? "🟡 Good start! Aim for 20%+ to build wealth faster."
              : "🔴 You're spending more than you earn. Time to trim expenses!"}
          </p>
        </div>
        <div
          style={{
            fontSize: 48,
            fontWeight: 900,
            color: srColor,
            letterSpacing: "-2px",
            flexShrink: 0,
          }}
        >
          {savingsRate}%
        </div>
      </div>

      {/* Category table */}
      {categoryData.length > 0 && (
        <div className="card" style={{ marginBottom: 20 }}>
          <h3 style={{ fontWeight: 800, fontSize: 16, color: "var(--text-1)", marginBottom: 16 }}>
            🏷️ Category Breakdown
          </h3>
          <div style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Spent</th>
                  <th>% of Expenses</th>
                  <th>Transactions</th>
                </tr>
              </thead>
              <tbody>
                {[...categoryData]
                  .sort((a, b) => b.value - a.value)
                  .map((item, idx) => {
                    const pct = totalExpense > 0 ? ((item.value / totalExpense) * 100).toFixed(1) : 0;
                    const count = transactions.filter(
                      (t) => t.category === item.name && t.type === "expense"
                    ).length;
                    const color = CHART_COLORS[idx % CHART_COLORS.length];
                    return (
                      <tr key={item.name}>
                        <td>
                          <span style={{ marginRight: 8 }}>{getCategoryEmoji(item.name)}</span>
                          <span style={{ fontWeight: 700, color: "var(--text-1)" }}>{item.name}</span>
                        </td>
                        <td>
                          <span style={{ fontWeight: 800, color: "var(--red)" }}>{formatCurrency(item.value)}</span>
                        </td>
                        <td>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div
                              style={{
                                width: 80, height: 6,
                                background: "var(--surface-2)",
                                borderRadius: 99,
                                overflow: "hidden",
                              }}
                            >
                              <div style={{ height: "100%", width: `${pct}%`, background: color, borderRadius: 99 }} />
                            </div>
                            <span style={{ fontSize: 12, fontWeight: 800, color }}>{pct}%</span>
                          </div>
                        </td>
                        <td>
                          <span
                            className="badge badge-cat"
                            style={{ fontSize: 12 }}
                          >
                            {count} tx
                          </span>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Recurring */}
      {recurringTransactions.length > 0 && (
        <div className="card">
          <h3 style={{ fontWeight: 800, fontSize: 16, color: "var(--text-1)", marginBottom: 16 }}>
            🔄 Recurring Expenses
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: 12,
            }}
          >
            {recurringTransactions.map((t) => (
              <div
                key={t.id}
                style={{
                  padding: "16px",
                  background: "var(--surface-2)",
                  border: "1.5px solid rgba(124,58,237,0.15)",
                  borderRadius: "var(--r)",
                  transition: "var(--transition)",
                }}
              >
                <div style={{ fontSize: 24, marginBottom: 10 }}>{getCategoryEmoji(t.category)}</div>
                <p style={{ fontWeight: 800, fontSize: 14, color: "var(--text-1)", marginBottom: 4 }}>
                  {t.title}
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="badge badge-cat">{t.category}</span>
                  <span
                    style={{
                      fontWeight: 900,
                      fontSize: 15,
                      color: t.type === "expense" ? "var(--red)" : "var(--green)",
                    }}
                  >
                    {formatCurrency(t.amount)}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: 16,
              padding: "12px 16px",
              background: "linear-gradient(135deg, #ede9fe, #fce7f3)",
              borderRadius: "var(--r-sm)",
              fontSize: 13,
              fontWeight: 700,
              color: "var(--grad-1)",
            }}
          >
            💡 Total recurring costs:{" "}
            <strong>
              {formatCurrency(
                recurringTransactions
                  .filter((t) => t.type === "expense")
                  .reduce((a, t) => a + t.amount, 0)
              )}
              /month
            </strong>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analytics;