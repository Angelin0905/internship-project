# Internship Project

A collection of projects completed during my internship, showcasing various web development skills and technologies.

## Projects

### Project 1: Simple Task Manager
A web-based task management application for organizing daily tasks.

**Technologies:** HTML, CSS, JavaScript

**Features:**
- Add new tasks
- Mark tasks as completed
- Delete tasks
- Quick task entry using Enter key

**How to Run:**
1. Download the project files
2. Open `index.html` in your browser

[View Project](./project1/)

---

### Project 2: Backend API
A simple backend API with GET and POST endpoints, request validation, and basic user handling.

**Technologies:** Node.js, Express.js

**Endpoints:**
- `GET /` - Health check and endpoint list
- `GET /users` - Returns stored users
- `POST /users` - Creates a new user

**Setup:**
```bash
npm install
npm start
```

**Example POST /users Request:**
```json
{
  "name": "Alice",
  "email": "alice@example.com",
  "age": 28
}
```

**Access:** Open `http://localhost:3000` in your browser

[View Project](./project2/)

---

### Project 3: Simple CRUD Backend
A minimal Node.js backend API connected to a SQLite database with full CRUD functionality.

**Technologies:** Node.js, Express.js, SQLite

**Features:**
- RESTful API endpoints for items management
- SQLite database (data.db)
- Full CRUD operations

**Endpoints:**
- `GET /items` - Retrieve all items
- `GET /items/:id` - Retrieve a specific item
- `POST /items` - Create a new item
- `PUT /items/:id` - Update an item
- `DELETE /items/:id` - Delete an item

**Setup:**
```bash
npm install
npm start
```

**Example Request Payload:**
```json
{
  "title": "First note",
  "description": "Store some text here"
}
```

[View Project](./project%203/)

---

### Project 4: Frontend-Backend API Integration
A complete full-stack demo integrating a frontend UI with backend APIs using Express and Fetch.

**Technologies:** Node.js, Express.js, HTML, CSS, JavaScript, Fetch API

**Features:**
- Dynamic link management system
- GET `/api/links` - Load saved links
- POST `/api/links` - Save new links
- Error handling with user-friendly messages
- Async/await for API calls

**Project Structure:**
```
project4/
├── frontend/
│   ├── index.html
│   ├── index.css
│   └── index.js
└── backend/
    ├── server.js
    └── package.json
```

**Setup:**
1. Navigate to `project4/backend`
2. Run `npm install`
3. Run `npm start`
4. Open `http://localhost:3000`

**Note:** The backend stores links in memory, so data resets when the server restarts.

[View Project](./project4/)

---

## About
These projects demonstrate my understanding of:
- Frontend development (HTML, CSS, JavaScript)
- Backend development (Node.js, Express.js)
- Database management (SQLite)
- RESTful API design
- Full-stack development and frontend-backend integration
- Request validation and error handling
