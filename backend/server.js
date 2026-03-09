import express from 'express';
import cors from 'cors';
import customerRoutes from './routes/customerRoutes.js';
import billingRoutes from './routes/billingRoutes.js';

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/customers', customerRoutes);
app.use('/', billingRoutes);

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
