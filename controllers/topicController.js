const { pool } = require('../db');

async function getTopics(req, res) {
  try {
    const result = await pool.query(
      'SELECT id, name, description, level FROM topics ORDER BY id ASC'
    );
    res.status(200).json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

module.exports = { getTopics };
