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

The API listens on `http://localhost:3000` by default:

- `GET /api/health` — health check
- `GET /api/hello` — example response

Set `PORT` to use a different backend port.

## Run the frontend

In another terminal:

```powershell
cd frontend
npm install
npm start
```

Open `http://localhost:4300`. The Angular dev-server proxy forwards `/api` requests to `http://localhost:3000`.

## Project layout

```text
backend/   NestJS API
frontend/  Angular Material application
```

The frontend home page checks the backend health endpoint. Use it as a base for training exercises involving Angular components, routing, services, and HTTP APIs.
