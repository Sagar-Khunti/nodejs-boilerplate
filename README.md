# Node.js Boilerplate

A minimal Node.js + Express boilerplate with environment config and sample API routes.

## Setup

```bash
npm install
cp .env.example .env
```

## Run

```bash
# Production
npm start

# Development (with nodemon – auto-restart on file changes)
npm run dev
```

## Endpoints

- `GET /health` – Health check
- `GET /api` – API welcome message
- `GET /api/users` – Sample users list

## Structure

```
src/
  index.js      # Entry point, starts server
  app.js        # Express app and middleware
  config/       # Configuration
  routes/       # API routes
```
