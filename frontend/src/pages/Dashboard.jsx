import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function Dashboard() {
  const [data, setData] = useState({});
  useEffect(() => { api.get('/dashboard').then((r) => setData(r.data)).catch(() => {}); }, []);

  const cards = [
    ['عدد العملاء', data.totalCustomers || 0],
    ['الأرباح اليوم', data.todayRevenue || 0],
    ['الأرباح الشهرية', data.monthRevenue || 0],
    ['عدد الفواتير غير المدفوعة', data.unpaidInvoices || 0]
  ];

  return <div className="grid md:grid-cols-4 gap-4">{cards.map(([t,v]) => <div key={t} className="bg-white p-4 rounded shadow"><p>{t}</p><h2 className="text-2xl font-bold">{v}</h2></div>)}</div>;
}
