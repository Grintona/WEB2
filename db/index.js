const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on('error', (err) => {
  console.error('Unexpected PostgreSQL pool error:', err);
});

async function initDb() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not set. Copy .env.example to .env and configure PostgreSQL.');
  }
  const schemaPath = path.join(__dirname, 'schema.sql');
  const sql = await fs.promises.readFile(schemaPath, 'utf8');
  await pool.query(sql);
}

module.exports = { pool, initDb };
