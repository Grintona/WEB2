# Tazatil

**Tazatil** is an educational web project for self-study of the Kazakh language. Users will be able to learn new words, review material, and track their progress at a comfortable pace and at any time.

This repository contains **Assignment 1: Server-Side Programming Fundamentals with Node.js**. It is a simple website served by a Node.js server that uses only built-in modules (`http`, `fs`, `path`), with no Express.

### Planned features

- **Dictionary**: a library of words with translations and examples.
- **Learning new words**: flashcards for memorizing new vocabulary.
- **Knowledge check**: tests and exercises based on the material covered.
- **Progress**: learning statistics and a list of learned words.

## Team

| Full name | Group | GitHub | Email |
|---|---|---|---|
| Mikhail Gulyayev | IT-2512 | [Grintona](https://github.com/Grintona) | misha2007gg23@gmail.com |
| Beknur Abdykhamit | IT-2512 | [ADSKI-KIADS](https://github.com/ADSKI-KIADS) | beknur.abdykhamit@gmail.com |
| Miras Zhumazhan | IT-2512 | [mmionya](https://github.com/mmionya) | miraszhumazhann@gmail.com |

### Contributions

- **Mikhail Gulyayev**: project setup and structure, `package.json`, HTTP server and routing in `server.js`, and a fix for serving images.
- **Beknur Abdykhamit**: page design and `public/style.css`, the Home (`index.html`) and About (`about.html`) pages, and the images and SVG ornaments in `public/images/`.
- **Miras Zhumazhan**: the Contact (`contact.html`) and 404 (`404.html`) pages with their styles, and a rewrite of static file serving (MIME types, 404/403/405/500 handling, `HEAD` support).

## Tech stack

- Node.js (built-in modules only: `http`, `fs`, `path`)
- HTML5, CSS3

## Project structure

```
WEB2/
├── public/
│   ├── images/          # batyr.jpg, nav-ornament.svg, pattern.svg
│   └── style.css        # shared styles for all pages
├── views/
│   ├── index.html       # Home page
│   ├── about.html       # About page
│   ├── contact.html     # Contact page
│   └── 404.html         # Not Found page
├── server.js            # HTTP server and routing
├── package.json
└── README.md
```

## Installation and running

Requirements: [Node.js](https://nodejs.org/) (v14 or newer). No dependencies need to be installed.

```bash
git clone https://github.com/Grintona/WEB2.git
cd WEB2
npm start          # or: node server.js
```

Then open <http://localhost:3000> in a browser.

To use a different port, set the `PORT` environment variable, e.g. `PORT=8080 npm start`.

Every request is logged to the console as `METHOD URL`, for example `GET /about`.

## Routes

| Route | Description | Status |
|---|---|---|
| `GET /` | Home page: project name, description, team, planned features | 200 |
| `GET /about` | Short information about the team and the project | 200 |
| `GET /contact` | Team contact information (emails, GitHub links) | 200 |
| `GET /public/<file>` | Static files from `public/` (CSS, images) | 200 / 404 |
| `GET /style.css`, `GET /images/<file>` | Shortcuts for static files in `public/` | 200 / 404 |
| any other path | Custom 404 page (`views/404.html`) | 404 |
| non-`GET`/`HEAD` methods | Method Not Allowed | 405 |
| file cannot be read | Internal Server Error | 500 |

All HTML and CSS files are read with `fs.readFile` and sent with the correct `Content-Type` (e.g. `text/html; charset=utf-8`, `text/css; charset=utf-8`).

## Use of AI tools

The team used **Gemini** and **Claude** to generate the project idea, review the code, and get code templates. All code was reviewed, adapted, and understood by the team, and each member can explain their part during the defense.
