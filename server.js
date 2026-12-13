const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const VIEWS_DIR = path.join(__dirname, "views");
const PUBLIC_DIR = path.join(__dirname, "public");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon"
};

const ROUTES = {
  "/": "index.html",
  "/about": "about.html",
  "/contact": "contact.html"
};

function sendFile(req, res, filePath, contentType, statusCode = 200, onNotFound = null) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      if ((err.code === "ENOENT" || err.code === "EISDIR") && typeof onNotFound === "function") {
        onNotFound();
        return;
      }

      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end(req.method === "HEAD" ? undefined : "500 Internal Server Error");
      return;
    }

    res.writeHead(statusCode, { "Content-Type": contentType });
    res.end(req.method === "HEAD" ? undefined : data);
  });
}

function sendNotFound(req, res) {
  const notFoundPath = path.join(VIEWS_DIR, "404.html");
  sendFile(req, res, notFoundPath, MIME_TYPES[".html"], 404);
}

function servePublicAsset(req, res, relativePath) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(relativePath);
  } catch {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(req.method === "HEAD" ? undefined : "400 Bad Request");
    return;
  }

  const resolvedPath = path.resolve(PUBLIC_DIR, decodedPath);
  if (!resolvedPath.startsWith(PUBLIC_DIR + path.sep)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(req.method === "HEAD" ? undefined : "403 Forbidden");
    return;
  }

  const ext = path.extname(resolvedPath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  sendFile(req, res, resolvedPath, contentType, 200, () => sendNotFound(req, res));
}

const server = http.createServer((req, res) => {
  const rawUrl = req.url || "/";
  const pathname = rawUrl.split("?")[0];
  console.log(`${req.method} ${rawUrl}`);

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, {
      "Content-Type": "text/plain; charset=utf-8",
      Allow: "GET, HEAD"
    });
    res.end("405 Method Not Allowed");
    return;
  }

  if (pathname === "/favicon.ico") {
    res.writeHead(204);
    res.end();
    return;
  }

  if (pathname === "/style.css") {
    servePublicAsset(req, res, "style.css");
    return;
  }

  if (pathname.startsWith("/public/")) {
    servePublicAsset(req, res, pathname.slice("/public/".length));
    return;
  }

  if (pathname.startsWith("/images/")) {
    servePublicAsset(req, res, pathname.slice(1));
    return;
  }

  if (Object.prototype.hasOwnProperty.call(ROUTES, pathname)) {
    const htmlPath = path.join(VIEWS_DIR, ROUTES[pathname]);
    sendFile(req, res, htmlPath, MIME_TYPES[".html"], 200);
    return;
  }

  sendNotFound(req, res);
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
