import React, { useState } from "react";
import toast from "react-hot-toast";
import { v4 as uuidv4 } from "uuid"; // safer than Date.now()

import { CATEGORIES } from "../constants"; // separate constants file

const defaultValues = {
  description: "",
  amount: "",
  type: "expense",
  category: "Food",
  date: new Date().toISOString().slice(0, 10),
};

export default function AddTransaction({ onAdd }) {
  const [form, setForm] = useState(defaultValues);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "amount") {
      const raw = value.replace(/,/g, "");
      if (!/^\d*\.?\d*$/.test(raw)) return;
      const formatted = raw ? new Intl.NumberFormat().format(raw) : "";
      setForm((prev) => ({ ...prev, [name]: formatted }));
    } else if (name === "type") {
      const next = CATEGORIES[value][0];
      setForm((prev) => ({ ...prev, type: value, category: next }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const amt = parseFloat(form.amount.replace(/,/g, ""));
    if (!form.description.trim() || !amt || amt <= 0) {
      toast.error("Please enter a valid description and amount");
      return;
    }

    onAdd({
      id: uuidv4(),
      description: form.description.trim(),
      amount: amt,
      type: form.type,
      category: form.category,
      date: form.date,
      createdAt: Date.now(),
    });

    toast.success("Transaction added ✅");
    setForm(defaultValues); // reset in one line
  };

  return (
    <div className="card">
      <h3 className="card-title text-danger">Add Transaction</h3>

      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <input
            className="input"
            type="text"
            name="description"
            placeholder="Description (e.g., Groceries, Salary)"
            value={form.description}
            onChange={handleChange}
          />
          <input
            className="input"
            type="text"
            name="amount"
            placeholder="Amount"
            value={form.amount}
            onChange={handleChange}
          />
          <select
            className="select"
            name="type"
            value={form.type}
            onChange={handleChange}
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select
            className="select"
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            {CATEGORIES[form.type].map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <input
            className="input"
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
          />
        </div>

        <div className="form-actions">
          <button className="btn btn-primary" type="submit">Add</button>
          <button
            className="btn btn-ghost"
            type="button"
            onClick={() => setForm(defaultValues)}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
