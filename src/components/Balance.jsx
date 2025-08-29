import React from "react";

function fmt(n, currency) {
  try {
    return new Intl.NumberFormat(undefined, { style: "currency", currency }).format(n);
  } catch {
    // Fallback if some currency isn't supported by the environment
    return `${currency} ${n.toFixed(2)}`;
  }
}

export default function Balance({ transactions, currency }) {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  return (
    <div className="card balance">
      <div className="stat">
        <h4>Balance</h4>
        <p className="value">{fmt(balance, currency)}</p>
      </div>
      <div className="stat">
        <h4>Total Income</h4>
        <p className="value">{fmt(income, currency)}</p>
      </div>
      <div className="stat">
        <h4>Total Expense</h4>
        <p className="value">{fmt(expense, currency)}</p>
      </div>
    </div>
  );
}
