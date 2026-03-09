import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function Customers() {
  const [rows, setRows] = useState([]);
  useEffect(() => { api.get('/customers').then((r) => setRows(r.data)).catch(() => {}); }, []);
  return (
    <div className="bg-white rounded shadow p-4 overflow-x-auto">
      <h2 className="font-bold mb-3">العملاء</h2>
      <table className="w-full text-sm"><thead><tr className="border-b"><th>رقم العميل</th><th>الاسم</th><th>الهاتف</th><th>العنوان</th><th>تاريخ الإنشاء</th></tr></thead>
      <tbody>{rows.map((r)=><tr key={r.id} className="border-b"><td>{r.id}</td><td>{r.name}</td><td>{r.phone}</td><td>{r.address}</td><td>{new Date(r.created_at).toLocaleDateString('ar')}</td></tr>)}</tbody></table>
    </div>
  );
}
