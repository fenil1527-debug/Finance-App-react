import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useFinance } from "../context/FinanceContext";
import { CATEGORIES } from "../utils/currencyFormatter";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";

const schema = yup.object({
  title: yup.string().required("Title is required").min(2, "Min 2 characters"),
  amount: yup
    .number()
    .typeError("Enter a valid number")
    .positive("Must be positive")
    .required("Amount is required"),
  category: yup.string().required("Pick a category"),
  type: yup.string().oneOf(["income", "expense"]).required(),
  date: yup.string().required("Date is required"),
  notes: yup.string().default(""),
  recurring: yup.boolean().default(false),
});

const AddTransaction = () => {
  const { addTransaction } = useFinance();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("Food");

  const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting }, reset } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      type: "expense",
      category: "Food",
      date: new Date().toISOString().split("T")[0],
      recurring: false,
      notes: "",
    },
  });

  const watchType = watch("type");
  const watchRecurring = watch("recurring");

  const onSubmit = (data) => {
    addTransaction({
      id: uuidv4(),
      ...data,
      amount: Number(data.amount),
      date: new Date(data.date).toISOString(),
    });
    toast.success("🎉 Transaction added!");
    reset();
    navigate("/transactions");
  };

  return (
    <div className="page-wrap">
      <div className="page-hero">
        <div className="page-eyebrow">✏️ New Entry</div>
        <h1 className="page-title">Add <span>Transaction</span></h1>
        <p className="page-sub">Record a new income or expense entry</p>
      </div>

      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        {/* Step card */}
        <div className="card">
          <form onSubmit={handleSubmit(onSubmit)}>

            {/* TYPE */}
            <div className="form-group">
              <label className="form-label">Transaction Type *</label>
              <div className="type-toggle">
                {["expense", "income"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={`toggle-btn${
                      watchType === type
                        ? type === "income"
                          ? " active-income"
                          : " active-expense"
                        : ""
                    }`}
                    onClick={() => {
                      setValue("type", type);
                      if (type === "income") { setValue("category", "Salary"); setSelectedCategory("Salary"); }
                      else { setValue("category", "Food"); setSelectedCategory("Food"); }
                    }}
                  >
                    {type === "expense" ? "📉 Expense" : "📈 Income"}
                  </button>
                ))}
              </div>
              <input type="hidden" {...register("type")} />
            </div>

            {/* TITLE */}
            <div className="form-group">
              <label className="form-label" htmlFor="tx-title">Title *</label>
              <input
                id="tx-title"
                className="form-control"
                {...register("title")}
                placeholder="e.g. Grocery, Netflix, Salary"
              />
              {errors.title && <p className="form-error">⚠ {errors.title.message}</p>}
            </div>

            {/* AMOUNT */}
            <div className="form-group">
              <label className="form-label" htmlFor="tx-amount">Amount (₹) *</label>
              <input
                id="tx-amount"
                className="form-control"
                type="number"
                step="0.01"
                {...register("amount")}
                placeholder="0.00"
              />
              {errors.amount && <p className="form-error">⚠ {errors.amount.message}</p>}
            </div>

            {/* CATEGORY */}
            <div className="form-group">
              <label className="form-label">Category *</label>
              <div className="category-grid">
                {CATEGORIES.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    className={`category-pill${selectedCategory === c.name ? " active" : ""}`}
                    onClick={() => { setValue("category", c.name); setSelectedCategory(c.name); }}
                  >
                    <span style={{ fontSize: 20, display: "block" }}>{c.emoji}</span>
                    {c.name}
                  </button>
                ))}
              </div>
              <input type="hidden" {...register("category")} />
              {errors.category && <p className="form-error">⚠ {errors.category.message}</p>}
            </div>

            {/* DATE */}
            <div className="form-group">
              <label className="form-label" htmlFor="tx-date">Date *</label>
              <input id="tx-date" className="form-control" type="date" {...register("date")} />
              {errors.date && <p className="form-error">⚠ {errors.date.message}</p>}
            </div>

            {/* NOTES */}
            <div className="form-group">
              <label className="form-label" htmlFor="tx-notes">Notes (optional)</label>
              <input id="tx-notes" className="form-control" {...register("notes")} placeholder="Any additional notes..." />
            </div>

            {/* RECURRING */}
            <div className="form-group">
              <label className="checkbox-wrapper" style={{ cursor: "pointer" }}>
                <input
                  id="tx-recurring"
                  type="checkbox"
                  {...register("recurring")}
                  onChange={(e) => setValue("recurring", e.target.checked)}
                />
                <div>
                  <p style={{ fontWeight: 700, fontSize: 14, color: "var(--text-1)" }}>
                    🔄 Recurring Transaction
                  </p>
                  <p style={{ fontSize: 12, color: "var(--text-3)", marginTop: 3, fontWeight: 500 }}>
                    E.g. rent, Netflix, gym, salary
                  </p>
                </div>
              </label>
            </div>

            {/* ACTIONS */}
            <div style={{ display: "flex", gap: 12 }}>
              <button
                id="submit-transaction"
                type="submit"
                className="btn btn-brand"
                style={{ flex: 1 }}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Saving..." : "✅ Add Transaction"}
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => navigate("/transactions")}>
                Cancel
              </button>
            </div>
          </form>
        </div>

        {/* Tips card */}
        <div
          style={{
            marginTop: 16,
            padding: "16px 20px",
            background: "linear-gradient(135deg, #ede9fe, #fce7f3)",
            borderRadius: "var(--r)",
            border: "1.5px solid rgba(124,58,237,0.15)",
          }}
        >
          <p style={{ fontSize: 13, fontWeight: 700, color: "var(--grad-1)", marginBottom: 4 }}>
            💡 Quick Tips
          </p>
          <ul style={{ fontSize: 12, color: "var(--text-2)", fontWeight: 500, paddingLeft: 16, lineHeight: 1.8 }}>
            <li>Mark subscriptions (Netflix, Spotify) as recurring</li>
            <li>Use descriptive titles to find transactions easily</li>
            <li>Set a monthly budget to track your spending habits</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AddTransaction;