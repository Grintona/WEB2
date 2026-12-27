const { pool } = require('../db');

const MAX_PG_INT = 2147483647;

function parsePositiveInt(value) {
  if (typeof value === 'number') {
    if (Number.isInteger(value) && value > 0 && value <= MAX_PG_INT) {
      return value;
    }
    return null;
  }

  if (typeof value === 'string' && /^[1-9]\d*$/.test(value)) {
    const num = Number(value);
    if (Number.isSafeInteger(num) && num <= MAX_PG_INT) {
      return num;
    }
  }

  return null;
}

function validateWordBody(rawBody) {
  const body =
    rawBody && typeof rawBody === 'object' && !Array.isArray(rawBody)
      ? rawBody
      : {};

  const kazakh = typeof body.kazakh === 'string' ? body.kazakh.trim() : '';
  const translation =
    typeof body.translation === 'string' ? body.translation.trim() : '';

  if (!kazakh || !translation) {
    return { error: 'Fields kazakh and translation are required' };
  }

  if (kazakh.length > 100 || translation.length > 100) {
    return {
      error: 'Fields kazakh and translation must be at most 100 characters',
    };
  }

  let example = '';
  if (body.example !== undefined && body.example !== null) {
    if (typeof body.example !== 'string') {
      return { error: 'Field example must be a string' };
    }
    example = body.example.trim();
  }

  if (
    body.topic_id === undefined ||
    body.topic_id === null ||
    body.topic_id === ''
  ) {
    return { error: 'Field topic_id is required' };
  }

  const topicId = parsePositiveInt(body.topic_id);
  if (topicId === null) {
    return { error: 'Invalid topic_id' };
  }

  return {
    data: {
      kazakh,
      translation,
      example,
      topic_id: topicId,
    },
  };
}

async function getWords(req, res) {
  try {
    const result = await pool.query(
      `SELECT
        w.id,
        w.kazakh,
        w.translation,
        w.example,
        w.topic_id,
        t.name AS topic_name,
        w.created_at
      FROM words w
      JOIN topics t ON w.topic_id = t.id
      ORDER BY w.id ASC`
    );
    res.status(200).json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

async function getWordById(req, res) {
  const id = parsePositiveInt(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: 'Invalid id' });
  }

  try {
    const result = await pool.query(
      `SELECT
        w.id,
        w.kazakh,
        w.translation,
        w.example,
        w.topic_id,
        t.name AS topic_name,
        w.created_at
      FROM words w
      JOIN topics t ON w.topic_id = t.id
      WHERE w.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Word not found' });
    }

    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

async function createWord(req, res) {
  const { error, data } = validateWordBody(req.body || {});
  if (error) {
    return res.status(400).json({ error });
  }

  try {
    const result = await pool.query(
      `INSERT INTO words (kazakh, translation, example, topic_id)
      VALUES ($1, $2, $3, $4)
      RETURNING *`,
      [data.kazakh, data.translation, data.example, data.topic_id]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23503') {
      return res.status(400).json({ error: 'Invalid topic_id' });
    }
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

async function updateWord(req, res) {
  const id = parsePositiveInt(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: 'Invalid id' });
  }

  const { error, data } = validateWordBody(req.body || {});
  if (error) {
    return res.status(400).json({ error });
  }

  try {
    const result = await pool.query(
      `UPDATE words
      SET kazakh = $1, translation = $2, example = $3, topic_id = $4
      WHERE id = $5
      RETURNING *`,
      [data.kazakh, data.translation, data.example, data.topic_id, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Word not found' });
    }

    res.status(200).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23503') {
      return res.status(400).json({ error: 'Invalid topic_id' });
    }
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

async function deleteWord(req, res) {
  const id = parsePositiveInt(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: 'Invalid id' });
  }

  try {
    const result = await pool.query(
      'DELETE FROM words WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Word not found' });
    }

    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

module.exports = {
  getWords,
  getWordById,
  createWord,
  updateWord,
  deleteWord,
};
