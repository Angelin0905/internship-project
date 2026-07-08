# Project4: Frontend-Backend API Integration

This demo integrates a frontend UI with backend APIs using Express and Fetch.

## Features

- GET `/api/links` to load saved links
- POST `/api/links` to save a new link
- Displays dynamic link list on the page
- Handles API errors and shows messages to the user

## Run

1. Open a terminal in `project4/backend`
2. Run `npm install`
3. Run `npm start`
4. Open `http://localhost:3000`

## Project structure

- `frontend/` — static UI files: `index.html`, `index.css`, `index.js`
- `backend/` — Express server and API code: `server.js`, `package.json`

## Notes

- The backend stores links in memory, so data resets when the server restarts.
- The frontend uses `fetch` and `async/await` for API calls.
