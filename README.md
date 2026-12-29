# RecruScore – Frontend

Web interface of RecruScore, a recruitment platform where companies publish job offers and candidates explore offers collected in a data warehouse.

The API lives in the [recruscore-backend](https://github.com/mohamed-azizmaghraoui-hub/recruscore-backend) project and must be running.

![RecruScore home page](docs/screenshot.png)

## Features

- **Candidate and expert**: search collected offers, view details and market analytics.
- **Company**: publish, edit and delete its own offers, view its analytics.
- **Admin**: manage users and offers, compare published and scraped offers.

## Stack

React 19, React Router 7, Material UI 7, Chart.js.

## Getting started

Requirements: Node.js 20 or later.

```bash
npm install
npm start
```

The application opens on `http://localhost:3000`. To use an API at another address, copy `.env.example` to `.env` and change `REACT_APP_API_URL`.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm start` | Start the development server |
| `npm test` | Run the tests |
| `npm run build` | Create the production build |

## Structure

```
src/components/   Pages and components, by role
src/hooks/        Shared React hooks
src/services/     API calls and session
src/utils/        Dates, charts and form helpers
```
