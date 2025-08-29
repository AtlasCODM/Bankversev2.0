import React, { useEffect, useMemo, useState } from "react";
import { Toaster } from "react-hot-toast";
import DarkModeToggle from "./components/DarkModeToggle";
import CurrencySwitcher from "./components/CurrencySwitcher";
import Balance from "./components/Balance";
import AddTransaction from "./components/AddTransaction";
import SearchFilter from "./components/SearchFilter";
import TransactionList from "./components/TransactionList";
import ExportButtons from "./components/ExportButtons";
import Chart from "./components/Chart";

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("bv:transactions");
    return saved ? JSON.parse(saved) : [];
  });

  const [currency, setCurrency] = useState(() => localStorage.getItem("bv:currency") || "USD");
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");

  // theme setup
  useEffect(() => {
    const saved = localStorage.getItem("bv:theme") || "light";
    document.documentElement.dataset.theme = saved;
  }, []);

  useEffect(() => localStorage.setItem("bv:transactions", JSON.stringify(transactions)), [transactions]);
  useEffect(() => localStorage.setItem("bv:currency", currency), [currency]);

  const filtered = useMemo(() => {
    return transactions
      .filter(t => (type === "all" ? true : t.type === type))
      .filter(t => t.description.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }, [transactions, query, type]);

  const add = (tx) => setTransactions(prev => [tx, ...prev]);
  const remove = (id) => setTransactions(prev => prev.filter(t => t.id !== id));

  return (
    <div className="app-shell">
      <Toaster position="top-right" />
      
      <header className="app-header">
        <div className="brand">
          <span role="img" aria-label="Bankverse Logo" className="logo">💸</span>
          <h1>Bankverse</h1>
          <span className="badge">v2.0</span>
        </div>
        <div className="header-actions">
          <CurrencySwitcher currency={currency} setCurrency={setCurrency} />
          <DarkModeToggle />
        </div>
      </header>

      <main className="grid">
        {/* Balance & Add Transaction */}
        <section className="card">
          <Balance transactions={transactions} currency={currency} />
          <AddTransaction onAdd={add} />
          <SearchFilter query={query} setQuery={setQuery} type={type} setType={setType} />
        </section>

        {/* Transactions + Extras */}
        <section className="card">
          <TransactionList transactions={filtered} currency={currency} onDelete={remove} />
          <ExportButtons transactions={filtered} currency={currency} />
          <Chart transactions={filtered} currency={currency} />
        </section>
      </main>
    </div>
  );
}
