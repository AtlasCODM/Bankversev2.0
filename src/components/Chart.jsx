import React, { useMemo } from "react";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

function groupByCategory(transactions){
  const res = {};
  transactions.forEach(t => { res[t.category] = (res[t.category] || 0) + (t.amount||0) });
  return res;
}

function monthlySeries(transactions){
  const map = {};
  transactions.forEach(t => {
    const m = t.date.slice(0,7); // YYYY-MM
    map[m] = (map[m] || 0) + (t.type==="expense" ? -t.amount : t.amount);
  });
  const keys = Object.keys(map).sort();
  return {labels:keys, data: keys.map(k=>map[k])};
}

export default function Charts({transactions,currency}){
  const byCat = useMemo(()=>groupByCategory(transactions),[transactions]);
  const pieData = {
    labels: Object.keys(byCat),
    datasets:[{data:Object.values(byCat).map(v=> Math.abs(v)), backgroundColor:[
      '#4caf50','#2196f3','#f59e0b','#ef4444','#a78bfa','#06b6d4','#f97316'
    ]}]
  };

  const monthly = useMemo(()=> monthlySeries(transactions),[transactions]);
  const barData = {
    labels: monthly.labels,
    datasets:[{ label:"Net", data:monthly.data, backgroundColor:monthly.data.map(v=> v<0?'#ef4444':'#4caf50') }]
  };

  return (
    <div className="card" style={{marginTop:12}}>
      <h3 style={{margin:"0 0 8px 0"}}>Analytics</h3>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <div style={{minHeight:240}}><Pie data={pieData} /></div>
        <div style={{minHeight:240}}><Bar data={barData} options={{plugins:{legend:{display:false}}}} /></div>
      </div>
    </div>
  );
}
