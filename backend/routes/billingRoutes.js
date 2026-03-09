import { Router } from 'express';
import {
  addPayment,
  createSale,
  getDashboard,
  getDebts,
  getInvoices,
  getPayments,
  getReports,
  getSales
} from '../controllers/billingController.js';

const router = Router();

router.post('/sales', createSale);
router.get('/sales', getSales);
router.get('/invoices', getInvoices);
router.post('/payments', addPayment);
router.get('/payments', getPayments);
router.get('/debts', getDebts);
router.get('/dashboard', getDashboard);
router.get('/reports', getReports);

export default router;
