import React from "react";

const CURRENCIES = [
  { code: "USD", label: "USD $" },
  { code: "EUR", label: "EUR €" },
  { code: "GBP", label: "GBP £" },
  { code: "JPY", label: "JPY ¥" },
  { code: "NGN", label: "NGN ₦" },
  { code: "GHS", label: "GHS ₵" },
  { code: "ZAR", label: "ZAR R" },
  { code: "KES", label: "KES KSh" },
  { code: "EGP", label: "EGP £" },
  { code: "XOF", label: "XOF CFA" },
  { code: "XAF", label: "XAF CFA" },
];

export default function CurrencySwitcher({ currency, setCurrency }) {
  return (
    <div className="currency-switcher">
      <span style={{ color: "var(--text-muted)", fontSize: 13 }}>Currency</span>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
        aria-label="Currency"
      >
        {CURRENCIES.map((c) => (
          <option key={c.code} value={c.code}>{c.label}</option>
        ))}
      </select>
    </div>
  );
}
