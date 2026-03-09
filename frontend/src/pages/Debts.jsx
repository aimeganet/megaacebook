import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function Debts() {
  const [rows, setRows] = useState([]);
  useEffect(() => { api.get('/debts').then((r) => setRows(r.data)).catch(() => {}); }, []);
  return <div className="bg-white rounded shadow p-4 overflow-x-auto"><h2 className="font-bold mb-3">العملاء غير المسددين</h2><table className="w-full"><thead><tr className="border-b"><th>اسم العميل</th><th>المبلغ</th><th>تاريخ الفاتورة</th><th>الأيام المتأخرة</th></tr></thead><tbody>{rows.map((r,idx)=><tr key={idx} className="border-b"><td>{r.customer_name}</td><td>{r.total_amount}</td><td>{new Date(r.created_at).toLocaleDateString('ar')}</td><td>{r.overdue_days}</td></tr>)}</tbody></table></div>;
}
