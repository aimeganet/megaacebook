import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function Reports() {
  const [report, setReport] = useState({ dailySales: [], monthlyRevenue: [], topCustomers: [] });
  useEffect(() => { api.get('/reports').then((r) => setReport(r.data)).catch(() => {}); }, []);
  return <div className="grid md:grid-cols-3 gap-4">{[['المبيعات اليومية', report.dailySales, 'day'], ['الإيراد الشهري', report.monthlyRevenue, 'month'], ['أفضل العملاء', report.topCustomers, 'name']].map(([title, rows, key]) => <div key={title} className="bg-white p-4 rounded shadow"><h2 className="font-bold mb-3">{title}</h2>{rows.map((r,i)=><p key={i}>{r[key]} - {r.total}</p>)}</div>)}</div>;
}
