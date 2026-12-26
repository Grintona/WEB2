CREATE TABLE IF NOT EXISTS topics (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT NOT NULL DEFAULT '',
  level VARCHAR(20) NOT NULL DEFAULT 'A1'
);

ALTER TABLE topics ADD COLUMN IF NOT EXISTS level VARCHAR(20) NOT NULL DEFAULT 'A1';

CREATE TABLE IF NOT EXISTS words (
  id SERIAL PRIMARY KEY,
  kazakh VARCHAR(100) NOT NULL,
  translation VARCHAR(100) NOT NULL,
  example TEXT NOT NULL DEFAULT '',
  topic_id INTEGER NOT NULL REFERENCES topics(id) ON DELETE RESTRICT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO topics (name, description, level)
VALUES
  ('Greetings', 'Common greetings and polite expressions', 'A1'),
  ('Family', 'Words for family members and relatives', 'A1'),
  ('Food & Drinks', 'Everyday meals, ingredients, and beverages', 'A1'),
  ('Travel', 'Useful vocabulary for trips and navigation', 'A2')
ON CONFLICT (name) DO NOTHING;

INSERT INTO words (kazakh, translation, example, topic_id)
SELECT v.kazakh, v.translation, v.example, t.id
FROM (VALUES
  ('Сәлем', 'Hello', 'Сәлем, досым!', 'Greetings'),
  ('Ана', 'Mother', 'Менің анам мұғалім.', 'Family'),
  ('Шай', 'Tea', 'Мен ыстық шай ішемін.', 'Food & Drinks')
) AS v(kazakh, translation, example, topic_name)
JOIN topics t ON t.name = v.topic_name
WHERE NOT EXISTS (SELECT 1 FROM words);
