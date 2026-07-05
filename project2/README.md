# Project 2 Backend API

A simple backend API with GET and POST endpoints, request validation, and basic user handling.

## Endpoints

- `GET /` - Health check and endpoint list
- `GET /users` - Returns stored users
- `POST /users` - Creates a new user

## POST /users request body

Example JSON:

```json
{
  "name": "Alice",
  "email": "alice@example.com",
  "age": 28
}
```

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
npm start
```

3. Open `http://localhost:3000` in your browser.
