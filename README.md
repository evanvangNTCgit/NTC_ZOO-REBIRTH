# Vang NTC Zoo

A full-stack zoo website built with Node.js and Express. It provides animal profiles and locations, event information, visitor registration, contact submissions, reviews, PWA support, and password-protected administration tools.

## Features

- Browse animal profiles and maintenance information
- View zoo location and map information
- Register zoo members
- Submit contact messages and visitor reviews
- Browse and manage zoo events
- Add, update, or remove animals through the admin dashboard
- Responsive EJS views and Bootstrap styling
- Webpack-bundled browser JavaScript and service-worker support

## Technology

- Node.js and Express 5
- EJS templates
- SQLite
- Bootstrap 5
- Webpack and Gulp
- Jasmine
- JSON Web Tokens, bcrypt, and cookie sessions

## Prerequisites

- Node.js 20 or newer
- npm

## Installation

```bash
npm install
```

Create a `.env` file in the project root:

```dotenv
PORT=3000
DatabaseName=ZooVangDatabase.db
AdminPass=replace-with-a-secure-password
```

- `PORT` is optional and defaults to `3000`.
- `DatabaseName` is the SQLite database filename relative to the project root.
- `AdminPass` controls access to the admin area.

An SQLite database named `ZooVangDatabase.db` is included in the repository. The events service creates its table automatically if needed; the remaining tables are expected to exist in the supplied database.

## Running the Application

Start normally:

```bash
npm start
```

Start with Nodemon:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Admin Access

Visit `/admin` and enter the password configured by `AdminPass` in `.env`. The admin session can then manage animals and other administrative content.

## Build Assets

Build JavaScript bundles and minify CSS:

```bash
npm run build
```

Useful asset commands:

```bash
npm run gulp
npm run gulpWatch
```

Webpack output is written to `views/dist/`.

## Tests

Run the Jasmine test suite:

```bash
npm test
```

The Jasmine configuration is in `test/spec/support/jasmine.mjs`.

## Project Structure

```text
routes/              Express route handlers
services/            Database and domain service classes
views/layout/        Shared EJS layout and partials
views/pages/         Page templates and browser scripts
views/styling/       Source CSS
views/dist/          Generated JavaScript bundles
test/                Jasmine specifications and helpers
index.js             Application entry point
webpack.config.js    Frontend bundle configuration
gulpfile.js          CSS and asset tasks
```

## Notes

Keep `.env` and database credentials private. Replace the example admin password before deploying, and rotate it if it has already been shared or committed.
