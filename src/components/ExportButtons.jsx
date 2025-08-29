import React from "react";
import Papa from "papaparse";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

export default function ExportButtons({transactions,currency}){
  const exportCSV = ()=>{
    const csv = Papa.unparse(transactions.map(t=>({
      Date:t.date, Description:t.description, Category:t.category, Type:t.type, Amount:t.amount
    })));
    const blob = new Blob([csv],{type:"text/csv;charset=utf-8;"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href=url; a.download="transactions.csv"; document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
  };

  const exportPDF = ()=>{
    const doc = new jsPDF();
    doc.text("Bankverse Transactions",14,14);
    const body = transactions.map((t,idx)=> [idx+1, t.date, t.description, t.category, t.type, t.amount]);
    autoTable(doc,{ head:[["#","Date","Description","Category","Type","Amount"]], body });
    doc.save("transactions.pdf");
  };

  return (
    <div className="export-row">
      <button className="btn btn-primary" onClick={exportCSV}>Export CSV</button>
      <button className="btn btn-ghost" onClick={exportPDF}>Export PDF</button>
    </div>
  );
}
