import mysql from 'mysql2/promise';
import pino from 'pino';
const logger = pino();

const pool = mysql.createPool({
  host: 'mysql_balances',
  user: 'root',
  password: 'root',
  database: 'balances',
  waitForConnections: true,
  connectionLimit: 10,
});

export async function getConnection() {
  return pool.getConnection();
}

export async function query(sql: string, params?: any[]) {
  const [rows] = await pool.query(sql, params);
  return rows;
}

export { pool, logger };
