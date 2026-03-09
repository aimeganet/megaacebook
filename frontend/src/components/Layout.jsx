import { Link, Outlet } from 'react-router-dom';

const items = [
  ['/', 'لوحة التحكم'],
  ['/customers', 'العملاء'],
  ['/sales', 'بيع الجيجات'],
  ['/invoices', 'الفواتير'],
  ['/payments', 'المدفوعات'],
  ['/debts', 'الديون'],
  ['/reports', 'التقارير'],
  ['/settings', 'الإعدادات']
];

export default function Layout() {
  return (
    <div className="min-h-screen md:flex">
      <aside className="bg-slate-900 text-white md:w-60 p-4">
        <h1 className="text-xl font-bold mb-4">نظام مزود الإنترنت</h1>
        <nav className="grid gap-2">
          {items.map(([to, label]) => (
            <Link key={to} to={to} className="bg-slate-800 hover:bg-slate-700 px-3 py-2 rounded">
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-4 md:p-6">
        <Outlet />
      </main>
    </div>
  );
}
