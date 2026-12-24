require('dotenv').config();

const express = require('express');
const path = require('path');
const logger = require('./middleware/logger');
const { initDb } = require('./db');
const pageRoutes = require('./routes/pageRoutes');
const exploreRoutes = require('./routes/exploreRoutes');
const contactRoutes = require('./routes/contactRoutes');
const wordRoutes = require('./routes/wordRoutes');
const topicRoutes = require('./routes/topicRoutes');
const externalRoutes = require('./routes/externalRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger);
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/', pageRoutes);
app.use('/', exploreRoutes);
app.use('/', contactRoutes);

app.use('/api/words', wordRoutes);
app.use('/api/topics', topicRoutes);
app.use('/api', externalRoutes);

app.use('/api', (req, res) => {
  res.status(404).json({ error: 'API route not found' });
});

app.use('/api', (err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  console.error(err);
  return res.status(500).json({ error: 'Internal server error' });
});

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

async function startServer() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

startServer();
