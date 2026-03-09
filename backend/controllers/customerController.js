import { pool } from '../database/db.js';

export async function createCustomer(req, res) {
  try {
    const { name, phone, address, mac_address } = req.body;
    const [result] = await pool.execute(
      'INSERT INTO customers (name, phone, address, mac_address) VALUES (?, ?, ?, ?)',
      [name, phone, address, mac_address]
    );
    res.status(201).json({ id: result.insertId, name, phone, address, mac_address });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function getCustomers(_req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM customers ORDER BY created_at DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function updateCustomer(req, res) {
  try {
    const { id } = req.params;
    const { name, phone, address, mac_address } = req.body;
    await pool.execute(
      'UPDATE customers SET name=?, phone=?, address=?, mac_address=? WHERE id=?',
      [name, phone, address, mac_address, id]
    );
    res.json({ id, name, phone, address, mac_address });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function deleteCustomer(req, res) {
  try {
    const { id } = req.params;
    await pool.execute('DELETE FROM customers WHERE id=?', [id]);
    res.json({ message: 'تم حذف العميل' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
