import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function Payments() {
  const [rows, setRows] = useState([]);
  const [invoice, setInvoice] = useState('');
  const [amount, setAmount] = useState('');
  const load = () => api.get('/payments').then((r) => setRows(r.data));
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/payments', { invoice_id: invoice, amount });
    setInvoice(''); setAmount('');
    load();
  };

  return <div className="grid md:grid-cols-2 gap-4"><form className="bg-white p-4 rounded shadow" onSubmit={submit}><h2 className="font-bold mb-2">المدفوعات</h2><input className="border p-2 rounded w-full mb-2" placeholder="رقم الفاتورة" value={invoice} onChange={(e)=>setInvoice(e.target.value)} /><input className="border p-2 rounded w-full mb-2" placeholder="المبلغ" value={amount} onChange={(e)=>setAmount(e.target.value)} /><button className="bg-green-700 text-white p-2 rounded">تسجيل الدفع</button></form><div className="bg-white rounded shadow p-4 overflow-x-auto"><table className="w-full"><thead><tr className="border-b"><th>العميل</th><th>المبلغ</th><th>التاريخ</th></tr></thead><tbody>{rows.map((r)=><tr key={r.id} className="border-b"><td>{r.customer_name}</td><td>{r.amount}</td><td>{new Date(r.payment_date).toLocaleDateString('ar')}</td></tr>)}</tbody></table></div></div>;
}
