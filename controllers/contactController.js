const fs = require('fs');
const path = require('path');

const messagesPath = path.join(__dirname, '..', 'data', 'messages.json');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderPage(title, content) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tazatil - ${title}</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <header class="header">
    <div class="container header-inner">
      <a href="/" class="logo">Tazatil</a>
      <input type="checkbox" id="menu-toggle" class="menu-toggle">
      <label for="menu-toggle" class="menu-button" aria-label="Menu">
        <span></span>
        <span></span>
        <span></span>
      </label>
      <nav class="nav">
        <a href="/">Main</a>
        <a href="/about">About</a>
        <a href="/contact" class="active">Contact</a>
      </nav>
    </div>
  </header>

  <main class="container">
${content}
  </main>

  <footer class="footer">
    <div class="container">
      <p>2026 Tazatil</p>
    </div>
  </footer>
</body>
</html>`;
}

function getContact(req, res) {
  res.sendFile(path.join(__dirname, '..', 'views', 'contact.html'));
}

async function postContact(req, res) {
  const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
  const email = typeof req.body.email === 'string' ? req.body.email.trim() : '';
  const message = typeof req.body.message === 'string' ? req.body.message.trim() : '';

  // Server-side validation: HTML `required` can be bypassed (e.g. via Postman/curl).
  if (!name || !email || !message) {
    const content = `    <section class="hero">
      <div class="hero-body">
        <h1>Contact</h1>
        <div class="status-box status-error">All fields are required. Please fill in name, email and message.</div>
        <a href="/contact" class="btn">Back to Contact</a>
      </div>
    </section>`;
    return res.status(400).send(renderPage('Contact error', content));
  }

  try {
    let messages;
    try {
      const data = await fs.promises.readFile(messagesPath, 'utf8');
      messages = JSON.parse(data);
      if (!Array.isArray(messages)) messages = [];
    } catch (err) {
      if (err.code === 'ENOENT') {
        messages = [];
      } else {
        throw err;
      }
    }

    const nextId = messages.reduce((max, item) => Math.max(max, item.id || 0), 0) + 1;

    messages.push({
      id: nextId,
      name,
      email,
      message,
      createdAt: new Date().toISOString(),
    });

    await fs.promises.writeFile(messagesPath, JSON.stringify(messages, null, 2));

    const content = `    <section class="hero">
      <div class="hero-body">
        <h1>Contact</h1>
        <div class="status-box status-success">Thank you, ${escapeHtml(name)}! Your message has been received.</div>
        <a href="/contact" class="btn">Back to Contact</a>
      </div>
    </section>`;
    return res.send(renderPage('Message sent', content));
  } catch (err) {
    console.error(err);
    const content = `    <section class="hero">
      <div class="hero-body">
        <h1>Contact</h1>
        <div class="status-box status-error">Failed to save your message. Please try again later.</div>
        <a href="/contact" class="btn">Back to Contact</a>
      </div>
    </section>`;
    return res.status(500).send(renderPage('Contact error', content));
  }
}

module.exports = { getContact, postContact };
