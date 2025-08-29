import React from "react";
import toast from "react-hot-toast";

function fmt(n, currency) {
  try {
    return new Intl.NumberFormat(undefined, { style: "currency", currency }).format(n);
  } catch {
    return `${currency} ${n.toFixed(2)}`;
  }
}

export default function TransactionList({ transactions, currency, onDelete }) {
  if (!transactions.length) {
    return <div className="card empty">No transactions yet. Add one above 👆</div>;
  }

  return (
    <div className="card list">
      {transactions.map((t) => (
        <div className="item" key={t.id}>
          <div>
            <div className="desc">{t.description}</div>
            <div className="date">{t.date}</div>
          </div>

          <div className={`amount ${t.type}`}>
            {t.type === "expense" ? "-" : "+"}
            {fmt(t.amount, currency)}
          </div>

          <div className="chip">{t.category}</div>
          <div className="chip" style={{ justifySelf: "center" }}>{t.type}</div>

          <button
            className="btn btn-danger delete-btn"
            onClick={() => {
              onDelete(t.id);
              toast("Transaction deleted 🗑️");
            }}
            title="Delete transaction"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
