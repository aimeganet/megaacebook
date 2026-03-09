import { pool } from '../database/db.js';
import { applyQuotaAndBandwidth } from '../services/mikrotikService.js';

export async function createSale(req, res) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const { customerName, phone, address, mac_address, gb_amount, price, sale_date } = req.body;

    let customerId;
    const [existing] = await conn.execute('SELECT id FROM customers WHERE name = ? LIMIT 1', [customerName]);

    if (existing.length) {
      customerId = existing[0].id;
    } else {
      const [newCustomer] = await conn.execute(
        'INSERT INTO customers (name, phone, address, mac_address) VALUES (?, ?, ?, ?)',
        [customerName, phone || null, address || null, mac_address || null]
      );
      customerId = newCustomer.insertId;
    }

    const month = (sale_date || new Date().toISOString().slice(0, 10)).slice(0, 7);
    const [invoiceRows] = await conn.execute(
      'SELECT id, total_amount FROM invoices WHERE customer_id = ? AND month = ? LIMIT 1',
      [customerId, month]
    );

    let invoiceId;
    let totalAmount = Number(price);

    if (invoiceRows.length) {
      invoiceId = invoiceRows[0].id;
      totalAmount += Number(invoiceRows[0].total_amount);
      await conn.execute('UPDATE invoices SET total_amount=? WHERE id=?', [totalAmount, invoiceId]);
    } else {
      const [newInvoice] = await conn.execute(
        'INSERT INTO invoices (customer_id, month, total_amount, status) VALUES (?, ?, ?, ?)',
        [customerId, month, price, 'غير مدفوعة']
      );
      invoiceId = newInvoice.insertId;
    }

    const [saleResult] = await conn.execute(
      'INSERT INTO sales (customer_id, gb_amount, price, sale_date, invoice_id) VALUES (?, ?, ?, ?, ?)',
      [customerId, gb_amount, price, sale_date || new Date(), invoiceId]
    );

    await conn.execute('INSERT INTO invoice_items (invoice_id, description, amount) VALUES (?, ?, ?)', [
      invoiceId,
      `بيع ${gb_amount} جيجا`,
      price
    ]);

    await conn.commit();

    const mikrotik = await applyQuotaAndBandwidth({ username: mac_address || customerName, gbAmount: gb_amount });

    res.status(201).json({ saleId: saleResult.insertId, invoiceId, customerId, mikrotik });
  } catch (error) {
    await conn.rollback();
    res.status(500).json({ message: error.message });
  } finally {
    conn.release();
  }
}

export async function getSales(_req, res) {
  const [rows] = await pool.query(
    `SELECT s.*, c.name AS customer_name
     FROM sales s
     JOIN customers c ON c.id = s.customer_id
     ORDER BY s.sale_date DESC`
  );
  res.json(rows);
}

export async function getInvoices(_req, res) {
  const [rows] = await pool.query(
    `SELECT i.*, c.name AS customer_name
     FROM invoices i
     JOIN customers c ON c.id = i.customer_id
     ORDER BY i.created_at DESC`
  );
  res.json(rows);
}

export async function addPayment(req, res) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const { invoice_id, amount, method, payment_date } = req.body;

    await conn.execute(
      'INSERT INTO payments (invoice_id, amount, method, payment_date) VALUES (?, ?, ?, ?)',
      [invoice_id, amount, method || 'نقدي', payment_date || new Date()]
    );

    await conn.execute(
      'UPDATE invoices SET status = ?, paid_at = ? WHERE id = ?',
      ['مدفوعة', payment_date || new Date(), invoice_id]
    );

    await conn.commit();
    res.status(201).json({ message: 'تم تسجيل الدفعة' });
  } catch (error) {
    await conn.rollback();
    res.status(500).json({ message: error.message });
  } finally {
    conn.release();
  }
}

export async function getPayments(_req, res) {
  const [rows] = await pool.query(
    `SELECT p.*, i.month, c.name AS customer_name
     FROM payments p
     JOIN invoices i ON i.id = p.invoice_id
     JOIN customers c ON c.id = i.customer_id
     ORDER BY p.payment_date DESC`
  );
  res.json(rows);
}

export async function getDebts(_req, res) {
  const [rows] = await pool.query(
    `SELECT c.name AS customer_name, i.total_amount, i.created_at,
      DATEDIFF(CURDATE(), DATE(i.created_at)) AS overdue_days
     FROM invoices i
     JOIN customers c ON c.id = i.customer_id
     WHERE i.status = 'غير مدفوعة'
     ORDER BY i.created_at ASC`
  );
  res.json(rows);
}

export async function getDashboard(_req, res) {
  const [[customers]] = await pool.query('SELECT COUNT(*) AS total FROM customers');
  const [[todayRevenue]] = await pool.query(
    'SELECT IFNULL(SUM(amount), 0) AS total FROM payments WHERE DATE(payment_date) = CURDATE()'
  );
  const [[monthRevenue]] = await pool.query(
    'SELECT IFNULL(SUM(amount), 0) AS total FROM payments WHERE DATE_FORMAT(payment_date, "%Y-%m") = DATE_FORMAT(CURDATE(), "%Y-%m")'
  );
  const [[unpaid]] = await pool.query('SELECT COUNT(*) AS total FROM invoices WHERE status = "غير مدفوعة"');

  res.json({
    totalCustomers: customers.total,
    todayRevenue: todayRevenue.total,
    monthRevenue: monthRevenue.total,
    unpaidInvoices: unpaid.total
  });
}

export async function getReports(_req, res) {
  const [dailySales] = await pool.query(
    'SELECT DATE(sale_date) AS day, SUM(price) AS total FROM sales GROUP BY DATE(sale_date) ORDER BY day DESC LIMIT 30'
  );
  const [monthlyRevenue] = await pool.query(
    'SELECT month, SUM(total_amount) AS total FROM invoices GROUP BY month ORDER BY month DESC LIMIT 12'
  );
  const [topCustomers] = await pool.query(
    `SELECT c.name, SUM(i.total_amount) AS total
     FROM invoices i JOIN customers c ON c.id = i.customer_id
     GROUP BY c.id, c.name
     ORDER BY total DESC LIMIT 10`
  );
  res.json({ dailySales, monthlyRevenue, topCustomers });
}
