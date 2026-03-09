import { useState } from 'react';
import { api } from '../services/api';

export default function Sales() {
  const [form, setForm] = useState({ customerName: '', gb_amount: '', price: '', sale_date: '' });
  const [msg, setMsg] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    await api.post('/sales', form);
    setMsg('تمت عملية البيع بنجاح');
  };
  return (
    <div className="bg-white p-4 rounded shadow max-w-xl">
      <h2 className="font-bold mb-3">بيع الجيجات</h2>
      <form onSubmit={submit} className="grid gap-3">
        <input className="border p-2 rounded" placeholder="اسم العميل" onChange={(e)=>setForm({...form, customerName:e.target.value})} />
        <input className="border p-2 rounded" placeholder="عدد الجيجات" type="number" onChange={(e)=>setForm({...form, gb_amount:e.target.value})} />
        <input className="border p-2 rounded" placeholder="السعر" type="number" onChange={(e)=>setForm({...form, price:e.target.value})} />
        <input className="border p-2 rounded" type="date" onChange={(e)=>setForm({...form, sale_date:e.target.value})} />
        <button className="bg-blue-700 text-white rounded p-2">حفظ</button>
      </form>
      {msg && <p className="text-green-700 mt-2">{msg}</p>}
    </div>
  );
}
