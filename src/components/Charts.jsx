import {
  PieChart, Pie, Cell, Tooltip, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, LineChart, Line,
  ResponsiveContainer, Legend,
} from "recharts";
import { CHART_COLORS, formatCurrency } from "../utils/currencyFormatter";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: "#fff",
          border: "1.5px solid rgba(167,139,250,0.25)",
          borderRadius: 12,
          padding: "10px 14px",
          fontSize: 13,
          boxShadow: "0 8px 24px rgba(124,58,237,0.15)",
        }}
      >
        {label && (
          <p style={{ color: "#5b4d7e", marginBottom: 6, fontWeight: 700, fontSize: 12 }}>{label}</p>
        )}
        {payload.map((entry, i) => (
          <p key={i} style={{ color: entry.color, fontWeight: 800 }}>
            {entry.name}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const SpendingPieChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={260}>
    <PieChart>
      <Pie
        data={data}
        dataKey="value"
        nameKey="name"
        cx="50%"
        cy="50%"
        outerRadius={105}
        innerRadius={58}
        paddingAngle={3}
        strokeWidth={0}
      >
        {data.map((entry, index) => (
          <Cell key={index} fill={CHART_COLORS[index % CHART_COLORS.length]} />
        ))}
      </Pie>
      <Tooltip content={<CustomTooltip />} />
      <Legend
        formatter={(value) => (
          <span style={{ color: "#5b4d7e", fontSize: 12, fontWeight: 600 }}>{value}</span>
        )}
      />
    </PieChart>
  </ResponsiveContainer>
);

export const IncomeExpenseBarChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={260}>
    <BarChart data={data} barSize={36} barGap={4}>
      <CartesianGrid strokeDasharray="3 3" stroke="rgba(167,139,250,0.15)" />
      <XAxis dataKey="month" tick={{ fill: "#9589b2", fontSize: 12, fontWeight: 500 }} />
      <YAxis tick={{ fill: "#9589b2", fontSize: 12 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
      <Tooltip content={<CustomTooltip />} />
      <Legend formatter={(value) => <span style={{ color: "#5b4d7e", fontSize: 12, fontWeight: 600 }}>{value}</span>} />
      <Bar dataKey="income" name="Income" fill="#059669" radius={[6, 6, 0, 0]} />
      <Bar dataKey="expense" name="Expense" fill="#dc2626" radius={[6, 6, 0, 0]} />
    </BarChart>
  </ResponsiveContainer>
);

export const MonthlyTrendLineChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={260}>
    <LineChart data={data}>
      <CartesianGrid strokeDasharray="3 3" stroke="rgba(167,139,250,0.15)" />
      <XAxis dataKey="month" tick={{ fill: "#9589b2", fontSize: 12, fontWeight: 500 }} />
      <YAxis tick={{ fill: "#9589b2", fontSize: 12 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
      <Tooltip content={<CustomTooltip />} />
      <Legend formatter={(value) => <span style={{ color: "#5b4d7e", fontSize: 12, fontWeight: 600 }}>{value}</span>} />
      <Line type="monotone" dataKey="expense" name="Expense" stroke="#dc2626" strokeWidth={2.5}
        dot={{ fill: "#dc2626", r: 4, strokeWidth: 0 }} activeDot={{ r: 6 }} />
      <Line type="monotone" dataKey="income" name="Income" stroke="#059669" strokeWidth={2.5}
        dot={{ fill: "#059669", r: 4, strokeWidth: 0 }} activeDot={{ r: 6 }} />
    </LineChart>
  </ResponsiveContainer>
);
