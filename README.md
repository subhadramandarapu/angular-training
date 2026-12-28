# Angular + NestJS Training Starter

A small full-stack template for Angular training. The frontend uses Angular Material and the backend uses NestJS.

## Requirements

- Node.js 20 or newer
- npm

## Run the backend

```powershell
cd backend
npm install
npm run start:dev
```

The API listens on `http://localhost:3001` by default:

- `GET /api/health` — health check
- `GET /api/hello` — example response
- `GET /api/tasks` — list tasks held in backend memory
- `POST /api/tasks` — add a task to backend memory

Tasks are stored in memory and reset when the backend restarts. Set `PORT` to use a different backend port.

## Run the frontend

In another terminal:

```powershell
cd frontend
npm install
npm start
```

Open `http://localhost:4300`. The task form uses reactive forms with required and minimum-length validation. The task list loads tasks using `HttpClient` GET, and submitting the form sends a POST request. The Angular dev-server proxy forwards `/api` requests to `http://localhost:3001`.

## Project layout

```text
backend/   NestJS API
frontend/  Angular Material application
```

Use this starter for training exercises involving Angular components, forms, routing, services, and HTTP APIs.
