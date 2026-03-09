# isp-billing-arabic

نظام فوترة مزود إنترنت بواجهة عربية RTL، مبني بـ Node.js + Express + React + Vite + Tailwind + MySQL.

## هيكل المشروع

- `backend/` الخادم وواجهات API.
- `frontend/` واجهة المستخدم.
- `database/schema.sql` مخطط قاعدة البيانات مع بيانات تجريبية.

## المتطلبات

- Node.js 18+
- MySQL 8+

## إعداد قاعدة البيانات

1. أنشئ قاعدة البيانات والجداول عبر:
   ```bash
   mysql -u root -p < database/schema.sql
   ```
2. أنشئ ملف `.env` داخل `backend/`:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=isp_billing_arabic
   PORT=4000

   # MikroTik (اختياري)
   MT_HOST=192.168.88.1
   MT_USER=admin
   MT_PASSWORD=admin
   MT_PORT=8728
   MT_RATE_LIMIT=10M/10M
   ```

## التشغيل المحلي (Windows)

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

ثم افتح:
- الواجهة: `http://localhost:5173`
- API: `http://localhost:4000`

## الصفحات

- لوحة التحكم
- العملاء
- بيع الجيجات
- الفواتير
- المدفوعات
- الديون
- التقارير
- الإعدادات

