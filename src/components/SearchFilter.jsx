import React from "react";

export default function SearchFilter({ query, setQuery, type, setType }) {
  return (
    <div className="card filters" style={{ marginTop: 12 }}>
      <input
        className="input"
        placeholder="Search by description…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <select
        className="select"
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <div />
    </div>
  );
}
