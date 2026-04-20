import { getCategoryEmoji, formatCurrency, formatDate } from "../utils/currencyFormatter";
import { toast } from "react-toastify";

const TransactionCard = ({ transaction, onDelete, onEdit }) => {
  const { title, category, amount, type, date, notes, recurring } = transaction;
  const emoji = getCategoryEmoji(category);

  return (
    <div className={`transaction-card${recurring ? " recurring" : ""}`}>
      <div className={`tx-icon ${type}`}>
        {emoji}
      </div>

      <div className="tx-info">
        <p className="tx-title">{title}</p>
        <div className="tx-meta">
          <span className={`badge ${type === "income" ? "badge-income" : "badge-expense"}`}>
            {type === "income" ? "↑ Income" : "↓ Expense"}
          </span>
          <span className="badge badge-cat">{category}</span>
          {recurring && <span className="badge badge-recurring">🔄 Recurring</span>}
          {notes && (
            <span style={{ fontSize: 11, color: "var(--text-3)", fontWeight: 500 }}>· {notes}</span>
          )}
        </div>
      </div>

      <div className="tx-right">
        <span className={`tx-amount ${type}`}>
          {type === "income" ? "+" : "−"}{formatCurrency(amount)}
        </span>
        <span className="tx-date">{formatDate(date)}</span>
      </div>

      <div className="tx-actions">
        <button
          className="btn btn-ghost btn-sm btn-icon"
          onClick={() => onEdit && onEdit(transaction)}
          title="Edit"
          id={`edit-${transaction.id}`}
        >
          ✏️
        </button>
        <button
          className="btn btn-danger btn-sm btn-icon"
          onClick={() => {
            onDelete(transaction.id);
            toast.error("Transaction deleted");
          }}
          title="Delete"
          id={`delete-${transaction.id}`}
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default TransactionCard;
