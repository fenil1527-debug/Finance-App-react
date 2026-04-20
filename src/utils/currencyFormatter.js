export const CATEGORIES = [
  { name: "Food", emoji: "🍕" },
  { name: "Travel", emoji: "✈️" },
  { name: "Rent", emoji: "🏠" },
  { name: "Shopping", emoji: "🛍️" },
  { name: "Entertainment", emoji: "🎬" },
  { name: "Health", emoji: "💊" },
  { name: "Utilities", emoji: "💡" },
  { name: "Subscriptions", emoji: "📺" },
  { name: "Salary", emoji: "💼" },
  { name: "Freelance", emoji: "💻" },
  { name: "Other", emoji: "📦" },
];

export const getCategoryEmoji = (category) => {
  return CATEGORIES.find((c) => c.name === category)?.emoji || "💰";
};

export const formatCurrency = (amount, symbol = "₹") => {
  return `${symbol}${Number(amount).toLocaleString("en-IN")}`;
};

export const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const CHART_COLORS = [
  "#6366f1",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#06b6d4",
  "#ec4899",
  "#8b5cf6",
  "#f97316",
  "#14b8a6",
  "#a78bfa",
  "#fb7185",
];
