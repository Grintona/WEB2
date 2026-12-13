const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;

function sendFile(res, filePath, contentType, statusCode = 200) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("500 Internal Server Error");
      return;
    }

    res.writeHead(statusCode, { "Content-Type": contentType });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const url = (req.url || "/").split("?")[0];
  console.log(`${req.method} ${url}`);

  if (url === "/style.css" || url === "/public/style.css") {
    const cssPath = path.join(__dirname, "public", "style.css");
    sendFile(res, cssPath, "text/css; charset=utf-8", 200);
    return;
  }

  const routes = {
    "/": "index.html",
    "/about": "about.html",
    "/contact": "contact.html"
  };

  if (Object.prototype.hasOwnProperty.call(routes, url)) {
    const htmlPath = path.join(__dirname, "views", routes[url]);
    sendFile(res, htmlPath, "text/html; charset=utf-8", 200);
    return;
  }

  const notFoundPath = path.join(__dirname, "views", "404.html");
  sendFile(res, notFoundPath, "text/html; charset=utf-8", 404);
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});