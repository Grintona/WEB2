# Tazatil

**Tazatil** is an educational web project for self-study of the Kazakh language. Users will be able to learn new words, review material, and track their progress at a comfortable pace and at any time.

This project is a website served by a Node.js/Express server (`app.js`). Pages are in `views/`, static files in `public/` are served at `/style.css` and `/images/...`, and messages from the contact form are stored in `data/messages.json`.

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

- **Mikhail Gulyayev**: project setup and structure, `package.json`, Express server and routing in `app.js`, and a fix for serving images.
- **Beknur Abdykhamit**: page design and `public/style.css`, the Home (`index.html`) and About (`about.html`) pages, and the images and SVG ornaments in `public/images/`.
- **Miras Zhumazhan**: the Contact (`contact.html`) and 404 (`404.html`) pages, and the contact form (`GET`/`POST /contact`) with server-side validation (400) and saving messages to `data/messages.json` in `controllers/contactController.js` / `routes/contactRoutes.js`.

## Tech stack

- Node.js + Express 5 (`express.urlencoded` fills `req.body` for form POSTs)
- Built-in `fs.promises` for reading/writing `data/messages.json`
- HTML5, CSS3

## Project structure

```
WEB2/
├── app.js               # Express server entry point
├── controllers/         # pageController.js, exploreController.js, contactController.js
├── middleware/          # logger.js (METHOD URL)
├── routes/              # pageRoutes.js, exploreRoutes.js, contactRoutes.js
├── data/
│   └── messages.json    # contact-form messages: [{id, name, email, message, createdAt}]
├── public/
│   ├── images/          # batyr.jpg, nav-ornament.svg, pattern.svg
│   └── style.css        # shared styles for all pages
├── views/
│   ├── index.html       # Home page
│   ├── about.html       # About page
│   ├── contact.html     # Contact page with the contact form
│   └── 404.html         # Not Found page
├── package.json
└── README.md
```

## Installation and running

Requirements: [Node.js](https://nodejs.org/) (v14 or newer).

```bash
git clone https://github.com/Grintona/WEB2.git
cd WEB2
npm install
npm start          # node app.js
```

Then open <http://localhost:3000> in a browser.

To use a different port, set the `PORT` environment variable, e.g. `PORT=8080 npm start`.

Every request is logged to the console as `METHOD URL`, for example `GET /about`.

## Routes

| Route | Description | Status |
|---|---|---|
| `GET /` | Home page: project name, description, team, planned features | 200 |
| `GET /about` | Short information about the team and the project | 200 |
| `GET /contact` | Team contact information and the contact form (`name`, `email`, `message`) | 200 |
| `POST /contact` | Validates fields (after `.trim()`), appends `{id, name, email, message, createdAt}` to `data/messages.json` without overwriting previous messages; confirmation page on success | 200 / 400 (missing/empty field) / 500 (file-system error) |
| `GET /search?q=...` | Search (400 without `q`) | 200 / 400 |
| `GET /item/:id` | Item page | 200 |
| `GET /style.css`, `GET /images/<file>` | Static files from `public/` | 200 / 404 |
| any other path | Custom 404 page (`views/404.html`) | 404 |

Pages are sent with `res.sendFile(...)`; form bodies are parsed by `express.urlencoded` into `req.body`. Server-side validation is required in addition to HTML `required`, because requests can bypass the browser (e.g. Postman/curl).

## Use of AI tools

The team used **Gemini** and **Claude** to generate the project idea, review the code, and get code templates. All code was reviewed, adapted, and understood by the team, and each member can explain their part during the defense.
