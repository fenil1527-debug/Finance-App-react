import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { CATEGORIES } from "../utils/currencyFormatter";
import { toast } from "react-toastify";

const schema = yup.object({
  title: yup.string().required("Title is required").min(2, "Min 2 characters"),
  amount: yup
    .number()
    .typeError("Enter a valid amount")
    .positive("Must be positive")
    .required("Amount is required"),
  category: yup.string().required("Pick a category"),
  type: yup.string().oneOf(["income", "expense"]).required(),
  date: yup.string().required("Date is required"),
  notes: yup.string().default(""),
  recurring: yup.boolean().default(false),
});

const EditModal = ({ transaction, onClose, onSave }) => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: transaction,
  });

  const watchType = watch("type");

  useEffect(() => { reset(transaction); }, [transaction, reset]);

  const onSubmit = (data) => {
    onSave({ ...transaction, ...data, amount: Number(data.amount) });
    toast.success("Transaction updated! ✅");
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">✏️ Edit Transaction</h2>
          <button className="btn btn-ghost btn-icon" onClick={onClose} style={{ borderRadius: "50%" }}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Type */}
          <div className="form-group">
            <label className="form-label">Type</label>
            <div className="type-toggle">
              {["expense", "income"].map((type) => (
                <label key={type} style={{ cursor: "pointer" }}>
                  <input type="radio" value={type} {...register("type")} style={{ display: "none" }} />
                  <div
                    className={`toggle-btn${
                      watchType === type
                        ? type === "income"
                          ? " active-income"
                          : " active-expense"
                        : ""
                    }`}
                  >
                    {type === "expense" ? "📉 Expense" : "📈 Income"}
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Title */}
          <div className="form-group">
            <label className="form-label">Title</label>
            <input className="form-control" {...register("title")} placeholder="Transaction title..." />
            {errors.title && <p className="form-error">⚠ {errors.title.message}</p>}
          </div>

          {/* Amount */}
          <div className="form-group">
            <label className="form-label">Amount (₹)</label>
            <input className="form-control" type="number" {...register("amount")} placeholder="0.00" />
            {errors.amount && <p className="form-error">⚠ {errors.amount.message}</p>}
          </div>

          {/* Category */}
          <div className="form-group">
            <label className="form-label">Category</label>
            <select className="form-control" {...register("category")}>
              {CATEGORIES.map((c) => (
                <option key={c.name} value={c.name}>{c.emoji} {c.name}</option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div className="form-group">
            <label className="form-label">Date</label>
            <input className="form-control" type="date" {...register("date")} />
            {errors.date && <p className="form-error">⚠ {errors.date.message}</p>}
          </div>

          {/* Notes */}
          <div className="form-group">
            <label className="form-label">Notes (optional)</label>
            <input className="form-control" {...register("notes")} placeholder="Any notes..." />
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            <button type="submit" className="btn btn-brand" style={{ flex: 1 }}>
              Save Changes
            </button>
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditModal;
