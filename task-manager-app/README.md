# Task Manager — React + Node.js

A full-stack task management app with a REST API backend and a React frontend.
Built to practice and demonstrate core web development fundamentals: component-based
UI, RESTful API design, state management, and CI automation.

## Features

- Create, update, delete, and filter tasks by status (`todo`, `in-progress`, `done`)
- Priority levels (High / Medium / Low) with due dates and overdue highlighting
- **"Most urgent right now" panel** — computed server-side using a custom
  **min-heap priority queue** (see `server/utils/priorityQueue.js`) that ranks
  pending tasks by a combined priority + due-date urgency score, rather than a
  simple array sort
- Responsive UI, no external UI framework — plain CSS with custom properties
- File-based JSON persistence (easy to swap for a real database later)

## Tech stack

| Layer     | Tech |
|-----------|------|
| Frontend  | React 18, Vite |
| Backend   | Node.js, Express |
| Data      | JSON file storage (`server/data/tasks.json`) |
| Testing   | Node's built-in `assert` module for unit tests on the priority queue logic |
| CI/CD     | GitHub Actions — installs deps, runs backend tests, and builds the frontend on every push/PR |

## Project structure

```
task-manager-app/
├── client/                 # React + Vite frontend
│   └── src/
│       ├── components/     # TaskForm, TaskList, TaskItem, FilterBar
│       ├── api.js          # fetch wrapper for the backend REST API
│       └── App.jsx
├── server/                 # Express backend
│   ├── routes/tasks.js     # CRUD + /next urgency endpoint
│   ├── utils/priorityQueue.js  # min-heap implementation + urgency scoring
│   ├── test/tasks.test.js  # unit tests
│   └── data/tasks.json     # seed data
└── .github/workflows/ci.yml
```

## Getting started

### Backend

```bash
cd server
npm install
npm start        # runs on http://localhost:5000
npm test         # runs unit tests for the priority queue
```

### Frontend

```bash
cd client
npm install
npm run dev       # runs on http://localhost:5173, proxies /api to the backend
```

Open `http://localhost:5173` in your browser. The Vite dev server proxies any
`/api/*` request to the Express backend on port 5000 (see `vite.config.js`).

## API reference

| Method | Endpoint            | Description                                  |
|--------|---------------------|-----------------------------------------------|
| GET    | `/api/tasks`         | List all tasks (`?status=todo` to filter)    |
| GET    | `/api/tasks/next`     | Pending tasks ordered by urgency (priority queue) |
| GET    | `/api/tasks/:id`      | Get a single task                            |
| POST   | `/api/tasks`          | Create a task                                |
| PUT    | `/api/tasks/:id`      | Update a task                                |
| DELETE | `/api/tasks/:id`      | Delete a task                                |

## Why a priority queue?

The "most urgent" list needs to be recomputed whenever tasks change. Instead of
sorting the whole array every time with `Array.prototype.sort` (which most
tutorials use), this project implements an explicit **binary min-heap** so the
urgency ranking is built with `O(log n)` insert/extract operations — a small,
honest way to apply data-structures fundamentals in a practical setting rather
than leaning on a built-in sort.

## Possible next steps

- Swap the JSON file store for SQLite/Postgres
- Add authentication (JWT) so tasks are scoped per user
- Add Jest/React Testing Library coverage for the frontend components
- Deploy backend to Render and frontend to Vercel
