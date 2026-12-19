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
        <a href="/contact">Contact</a>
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

function getSearch(req, res) {
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';

  if (!q) {
    const content = `    <section class="hero">
      <div class="hero-body">
        <h1>Search</h1>
        <div class="message message-error">The search query is empty. Enter a word and try again.</div>
        <a href="/" class="btn">Back to Main</a>
      </div>
    </section>`;
    return res.status(400).send(renderPage('Search error', content));
  }

  const content = `    <section class="hero">
      <div class="hero-body">
        <h1>Search</h1>
        <div class="message message-success">You searched for: <span class="query">${escapeHtml(q)}</span></div>
        <a href="/" class="btn">Back to Main</a>
      </div>
    </section>`;
  res.send(renderPage('Search', content));
}

function getItem(req, res) {
  const content = `    <section class="hero">
      <div class="hero-body">
        <h1>Item</h1>
        <p class="lead">Item ID: <span class="query">${escapeHtml(req.params.id)}</span></p>
        <a href="/" class="btn">Back to Main</a>
      </div>
    </section>`;
  res.send(renderPage('Item', content));
}

module.exports = { getSearch, getItem };