# Tazatil

**Tazatil** is an educational web project for self-study of the Kazakh language. Users will be able to learn new words, review material, and track their progress at a comfortable pace and at any time.

This project is built with Node.js, Express 5, and PostgreSQL (`app.js`). HTML pages live in `views/`, static assets in `public/` are served at `/style.css` and `/images/...`, contact-form messages are saved in `data/messages.json`, and the vocabulary REST API (`/api/*`) stores topics and words in PostgreSQL and integrates with the public MyMemory Translation API.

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

- **Mikhail Gulyayev**: project setup and structure, `package.json`, Express server and routing in `app.js`, static image serving fix; PostgreSQL pool and auto-init setup (`db/index.js`, base `db/schema.sql`, `.env.example`, `.gitignore`), `pg`/`dotenv` setup, and `/api/*` routing with JSON 404/error handlers in `app.js`.
- **Beknur Abdykhamit**: page design and `public/style.css`, Home (`index.html`), About (`about.html`), explore routes (`/search`, `/item/:id`), and assets in `public/images/`; `GET /api/topics` (`controllers/topicController.js`, `routes/topicRoutes.js`), `GET /api/info` and `GET /api/external` with MyMemory API (`controllers/externalController.js`, `routes/externalRoutes.js`), `topics.level` in `db/schema.sql`, ER diagram (`docs/er-diagram.png`), and `postman_collection.json`.
- **Miras Zhumazhan**: Contact (`contact.html`) and 404 (`404.html`) pages, contact form (`GET`/`POST /contact`) with server-side validation and `data/messages.json` storage; full `/api/words` CRUD (`controllers/wordController.js`, `routes/wordRoutes.js`) with `SQL JOIN`, parameterized queries (`$1`, `$2`, ...), and validation.

## Tech stack

- Node.js (v18+, built-in `fetch()` and `fs.promises`)
- Express 5 (`express.json()` for API JSON bodies, `express.urlencoded()` for HTML forms)
- PostgreSQL with `pg` (connection pool, parameterized queries) and `dotenv`
- HTML5, CSS3

## Project structure

```text
WEB2/
├── app.js                     # Express server entry point and middleware/route setup
├── controllers/
│   ├── contactController.js   # GET/POST /contact (data/messages.json)
│   ├── exploreController.js   # GET /search, GET /item/:id
│   ├── externalController.js  # GET /api/info, GET /api/external (MyMemory API)
│   ├── pageController.js      # GET /, GET /about
│   ├── topicController.js     # GET /api/topics
│   └── wordController.js      # CRUD /api/words with JOIN and validation
├── routes/
│   ├── contactRoutes.js
│   ├── exploreRoutes.js
│   ├── externalRoutes.js
│   ├── pageRoutes.js
│   ├── topicRoutes.js
│   └── wordRoutes.js
├── middleware/
│   └── logger.js              # Request logger (METHOD URL)
├── db/
│   ├── index.js               # PostgreSQL Pool and initDb()
│   └── schema.sql             # Table definitions and initial seed data
├── docs/
│   └── er-diagram.png         # Entity-Relationship diagram
├── data/
│   └── messages.json          # Contact-form messages: [{id, name, email, message, createdAt}]
├── public/
│   ├── images/                # batyr.jpg, nav-ornament.svg, pattern.svg
│   └── style.css              # Shared styles for all pages
├── views/
│   ├── index.html             # Home page
│   ├── about.html             # About page
│   ├── contact.html           # Contact page with the contact form
│   └── 404.html               # Not Found page
├── .env.example               # Environment variables template
├── postman_collection.json    # Postman collection (endpoints + error cases)
├── package.json
└── README.md
```

## Installation and database setup

Requirements: [Node.js](https://nodejs.org/) (v18 or newer) and [PostgreSQL](https://www.postgresql.org/).

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/Grintona/WEB2.git
   cd WEB2
   npm install
   ```

2. Create the PostgreSQL database:

   ```bash
   createdb -U postgres tazatil
   ```

   Or inside `psql`:

   ```sql
   CREATE DATABASE tazatil;
   ```

3. Create `.env` from `.env.example` and set your PostgreSQL credentials:

   ```bash
   cp .env.example .env
   ```

   ```env
   PORT=3000
   DATABASE_URL=postgres://postgres:your_password@localhost:5432/tazatil
   ```

   > Do not commit `.env` (it is listed in `.gitignore`).

4. Start the server:

   ```bash
   npm start
   ```

   On startup, `initDb()` automatically executes `db/schema.sql` (`CREATE TABLE IF NOT EXISTS` and initial seed rows), then listens on <http://localhost:3000>. Every request is logged to the console as `METHOD URL`.

## Database schema and ER diagram

The PostgreSQL schema is defined in `db/schema.sql` and contains two related tables connected by a foreign key (`1:N` — one topic can have many words):

### `topics`

| Column | Type | Constraints |
|---|---|---|
| `id` | `SERIAL` | `PRIMARY KEY` |
| `name` | `VARCHAR(100)` | `NOT NULL UNIQUE` |
| `description` | `TEXT` | `NOT NULL DEFAULT ''` |
| `level` | `VARCHAR(20)` | `NOT NULL DEFAULT 'A1'` |

### `words`

| Column | Type | Constraints |
|---|---|---|
| `id` | `SERIAL` | `PRIMARY KEY` |
| `kazakh` | `VARCHAR(100)` | `NOT NULL` |
| `translation` | `VARCHAR(100)` | `NOT NULL` |
| `example` | `TEXT` | `NOT NULL DEFAULT ''` |
| `topic_id` | `INTEGER` | `NOT NULL REFERENCES topics(id) ON DELETE RESTRICT` |
| `created_at` | `TIMESTAMP` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` |

### ER diagram

![ER Diagram](docs/er-diagram.png)

## Routes

### Web pages

| Route | Description | Status |
|---|---|---|
| `GET /` | Home page: project name, description, team, planned features | 200 |
| `GET /about` | Short information about the team and the project | 200 |
| `GET /contact` | Team contact information and the contact form (`name`, `email`, `message`) | 200 |
| `POST /contact` | Validates fields (after `.trim()`), appends `{id, name, email, message, createdAt}` to `data/messages.json` | 200 / 400 / 500 |
| `GET /search?q=...` | Search demo page (`400` without `q`) | 200 / 400 |
| `GET /item/:id` | Item demo page | 200 |
| `GET /style.css`, `GET /images/<file>` | Static files from `public/` | 200 / 404 |
| Any other non-API path | Custom HTML 404 page (`views/404.html`) | 404 |

### REST API (`/api/*`)

All API responses and errors are JSON; errors follow `{ "error": "..." }`.

| Method | Route | Description | Status |
|---|---|---|---|
| `GET` | `/api/words` | List all words sorted by `id` ascending with `topic_name` (`SQL JOIN`) | 200 / 500 |
| `GET` | `/api/words/:id` | Get a single word by `id` with `topic_name` | 200 / 400 / 404 / 500 |
| `POST` | `/api/words` | Create a word (`kazakh`, `translation`, optional `example`, `topic_id`) | 201 / 400 / 500 |
| `PUT` | `/api/words/:id` | Update an existing word by `id` | 200 / 400 / 404 / 500 |
| `DELETE` | `/api/words/:id` | Delete a word by `id` | 200 / 400 / 404 / 500 |
| `GET` | `/api/topics` | List all topics sorted by `id` ascending | 200 / 500 |
| `GET` | `/api/info` | Project information (`name`, `version`, `team`, `group`) | 200 |
| `GET` | `/api/external` | Translate an English word to Kazakh via MyMemory (`?word=...`, default `hello`) | 200 / 502 |
| Any | `/api/*` (unknown) | Unknown API route (`{ "error": "API route not found" }`) | 404 |

Malformed JSON request bodies to `/api/*` return `400` with `{ "error": "Invalid JSON" }`.

## External API

`GET /api/external` consumes the public **MyMemory Translation API** (`https://api.mymemory.translated.net/get`) using Node.js built-in `fetch()` with a 5-second timeout:

- Query parameter: `?word=<english_word>` (defaults to `hello`, language pair `en|kk`).
- Returns JSON with selected fields: `source`, `word`, `translation`, `sourceLang`, `targetLang`, and `match`.
- If MyMemory is unreachable, times out, or returns a non-200 response, the endpoint responds with HTTP `502` and `{ "error": "External API unavailable" }`.

## Testing with Postman

Import `postman_collection.json` into Postman, make sure the server is running (`npm start`), and run the collection folders in order:

1. **Endpoints (8)** — verifies `/api/topics`, `/api/info`, `/api/external` (default and `?word=book`), and the full `/api/words` CRUD cycle.
2. **Error cases** — verifies `400` (`Invalid id`, missing/empty fields, non-existent `topic_id`, `Invalid JSON`) and `404` (non-existent/deleted word, unknown `/api/unknown`).

## Use of AI tools

The team used **Gemini** and **Claude** to generate the project idea, review the code, and get code templates. All code was reviewed, adapted, and understood by the team, and each member can explain their part during the defense.
