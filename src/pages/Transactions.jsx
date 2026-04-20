import { useState, useCallback } from "react";
import { useTransactions } from "../hooks/useTransactions";
import TransactionCard from "../components/TransactionCard";
import SearchBar from "../components/SearchBar";
import Filters from "../components/Filters";
import EditModal from "../components/EditModal";
import { Link } from "react-router-dom";

const defaultFilters = {
  typeFilter: "all",
  categoryFilter: "all",
  sortBy: "date",
  startDate: "",
  endDate: "",
};

const Transactions = () => {
  const { transactions, deleteTransaction, updateTransaction } = useTransactions();
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState(defaultFilters);
  const [editing, setEditing] = useState(null);

  const handleSearch = useCallback((q) => setSearchQuery(q), []);

  let filtered = [...transactions];

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        (t.notes || "").toLowerCase().includes(q)
    );
  }
  if (filters.typeFilter !== "all") filtered = filtered.filter((t) => t.type === filters.typeFilter);
  if (filters.categoryFilter !== "all") filtered = filtered.filter((t) => t.category === filters.categoryFilter);
  if (filters.startDate) filtered = filtered.filter((t) => new Date(t.date) >= new Date(filters.startDate));
  if (filters.endDate) {
    const end = new Date(filters.endDate);
    end.setHours(23, 59, 59, 999);
    filtered = filtered.filter((t) => new Date(t.date) <= end);
  }
  if (filters.sortBy === "amount") filtered.sort((a, b) => b.amount - a.amount);
  else if (filters.sortBy === "date") filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  else if (filters.sortBy === "category") filtered.sort((a, b) => a.category.localeCompare(b.category));

  return (
    <div className="page-wrap">
      <div className="page-hero">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div className="page-eyebrow">📋 All Transactions</div>
            <h1 className="page-title">Transaction <span>History</span></h1>
            <p className="page-sub">{transactions.length} total · {filtered.length} shown</p>
          </div>
          <Link to="/transactions/new" className="btn btn-brand" id="add-transaction-btn">
            + Add Transaction
          </Link>
        </div>
      </div>

      {/* Search */}
      <div style={{ marginBottom: 12 }}>
        <SearchBar onSearch={handleSearch} />
      </div>

      {/* Filters */}
      <Filters filters={filters} onChange={setFilters} />

      {/* List */}
      {filtered.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <span className="empty-icon">🔍</span>
            <p className="empty-title">No transactions found</p>
            <p className="empty-sub">Try adjusting your search or filters</p>
            {transactions.length === 0 && (
              <Link to="/transactions/new" className="btn btn-brand" style={{ marginTop: 16 }}>
                + Add your first transaction
              </Link>
            )}
          </div>
        </div>
      ) : (
        <div className="tx-list">
          {filtered.map((t) => (
            <TransactionCard
              key={t.id}
              transaction={t}
              onDelete={deleteTransaction}
              onEdit={(tx) => setEditing(tx)}
            />
          ))}
        </div>
      )}

      {editing && (
        <EditModal
          transaction={{
            ...editing,
            date: editing.date
              ? new Date(editing.date).toISOString().split("T")[0]
              : "",
          }}
          onClose={() => setEditing(null)}
          onSave={(updated) => {
            updateTransaction({ ...updated, date: new Date(updated.date).toISOString() });
            setEditing(null);
          }}
        />
      )}
    </div>
  );
};

export default Transactions;