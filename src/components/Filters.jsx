import { CATEGORIES } from "../utils/currencyFormatter";

const Filters = ({ filters, onChange }) => {
  const { typeFilter, categoryFilter, sortBy, startDate, endDate } = filters;
  const handle = (key, value) => onChange({ ...filters, [key]: value });

  const hasActiveFilters =
    typeFilter !== "all" ||
    categoryFilter !== "all" ||
    sortBy !== "date" ||
    startDate ||
    endDate;

  return (
    <div className="filters-bar">
      {/* Type */}
      <select
        id="filter-type"
        className="form-control"
        value={typeFilter}
        onChange={(e) => handle("typeFilter", e.target.value)}
        style={{ minWidth: 120 }}
      >
        <option value="all">All Types</option>
        <option value="income">📈 Income</option>
        <option value="expense">📉 Expense</option>
      </select>

      {/* Category */}
      <select
        id="filter-category"
        className="form-control"
        value={categoryFilter}
        onChange={(e) => handle("categoryFilter", e.target.value)}
        style={{ minWidth: 150 }}
      >
        <option value="all">All Categories</option>
        {CATEGORIES.map((c) => (
          <option key={c.name} value={c.name}>
            {c.emoji} {c.name}
          </option>
        ))}
      </select>

      {/* Sort */}
      <select
        id="sort-by"
        className="form-control"
        value={sortBy}
        onChange={(e) => handle("sortBy", e.target.value)}
        style={{ minWidth: 150 }}
      >
        <option value="date">📅 Sort by Date</option>
        <option value="amount">💰 Sort by Amount</option>
        <option value="category">🏷️ Sort by Category</option>
      </select>

      {/* Start date */}
      <input
        id="filter-start-date"
        type="date"
        className="form-control"
        value={startDate}
        onChange={(e) => handle("startDate", e.target.value)}
        style={{ minWidth: 140 }}
      />

      {/* End date */}
      <input
        id="filter-end-date"
        type="date"
        className="form-control"
        value={endDate}
        onChange={(e) => handle("endDate", e.target.value)}
        style={{ minWidth: 140 }}
      />

      {/* Reset */}
      {hasActiveFilters && (
        <button
          className="btn btn-outline btn-sm"
          style={{ whiteSpace: "nowrap" }}
          onClick={() =>
            onChange({
              typeFilter: "all",
              categoryFilter: "all",
              sortBy: "date",
              startDate: "",
              endDate: "",
            })
          }
        >
          ✕ Reset
        </button>
      )}
    </div>
  );
};

export default Filters;
