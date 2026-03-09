import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function Invoices() {
  const [rows, setRows] = useState([]);
  useEffect(() => { api.get('/invoices').then((r) => setRows(r.data)).catch(() => {}); }, []);
  return <Table title="الفواتير" rows={rows} cols={['رقم الفاتورة','اسم العميل','الشهر','إجمالي المبلغ','الحالة','تاريخ الإنشاء']} map={(r)=><><td>{r.id}</td><td>{r.customer_name}</td><td>{r.month}</td><td>{r.total_amount}</td><td>{r.status}</td><td>{new Date(r.created_at).toLocaleDateString('ar')}</td></>} />;
}

function Table({ title, rows, cols, map }) {
  return <div className="bg-white rounded shadow p-4 overflow-x-auto"><h2 className="font-bold mb-3">{title}</h2><table className="w-full"><thead><tr className="border-b">{cols.map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>{rows.map(r=><tr className="border-b" key={r.id}>{map(r)}</tr>)}</tbody></table></div>;
}
