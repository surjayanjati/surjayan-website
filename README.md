# Surjayan Jati Portfolio

A full-stack portfolio website built from the resume PDF using:

- `frontend`: Next.js + TypeScript
- `backend`: Express + TypeScript with MVC structure
- `docker-compose`: local end-to-end orchestration

## Run Locally

1. Install dependencies:

```bash
npm install --workspace backend
npm install --workspace frontend
```

2. Start the backend:

```bash
npm run dev:backend
```

3. Start the frontend in another terminal:

```bash
npm run dev:frontend
```

For local development, the frontend talks to `http://localhost:5001` by default. You only need to set `NEXT_PUBLIC_API_URL` if you want to point it somewhere else.

The frontend prefers `http://localhost:3000`. If that port is already in use, it automatically moves to the next open port and prints the chosen URL in the terminal. The backend runs on `http://localhost:5001`.

## Run With Docker

Docker reads service-specific runtime settings from:

- `backend/.env` for backend secrets and database config
- `backend/.env.docker` for backend container overrides
- `frontend/.env.docker` for frontend container runtime config

```bash
docker compose up --build
```

## API Endpoints

- `GET /api/health`
- `GET /api/site-content`
- `GET /api/profile`
- `GET /api/experiences`
- `GET /api/projects`
- `GET /api/skills`
- `GET /api/education`
