# Simple CRUD Backend

A minimal Node.js backend that connects to a SQLite database and supports basic CRUD operations for items.

## Features

- SQLite database stored in `data.db`
- Simple schema for `items`
- Endpoints:
  - `GET /items`
  - `GET /items/:id`
  - `POST /items`
  - `PUT /items/:id`
  - `DELETE /items/:id`

## Setup

1. Install dependencies:

```bash
npm install
```

2. Run the server:

```bash
npm start
```

## Example request payload

```json
{
  "title": "First note",
  "description": "Store some text here"
}
```
