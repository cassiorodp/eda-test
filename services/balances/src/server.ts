import express from 'express';
import { query } from './db';

export function makeServer() {
  const app = express();
  app.use(express.json());

  app.get('/balances/:account_id', async (req, res) => {
    const { account_id } = req.params;
    try {
      const rows: any = await query(
        'SELECT account_id, balance FROM balances WHERE account_id = ?',
        [account_id],
      );
      if (!rows || (Array.isArray(rows) && rows.length === 0)) {
        return res.status(404).json({ error: 'account not found' });
      }
      return res.json(rows[0]);
    } catch (err) {
      return res.status(500).json({ error: 'internal error' });
    }
  });

  return app;
}
