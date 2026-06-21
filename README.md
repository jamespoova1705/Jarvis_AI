# J.A.R.V.I.S.

A JARVIS-inspired dashboard with a React frontend and FastAPI backend powered by Ollama.

## Project structure

- `Frontend/` — React + Vite UI
- `backend/` — FastAPI API for system metrics and chat

## Prerequisites

- Node.js 18+
- Python 3.10+
- [Ollama](https://ollama.com/) running locally with a model (e.g. `llama3.2`)

## Setup

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### Frontend

```bash
cd Frontend
npm install
npm run dev
```

Open [http://localhost:8080](http://localhost:8080).

## API

| Endpoint       | Method | Description              |
|----------------|--------|--------------------------|
| `/api/health`  | GET    | Backend health check     |
| `/api/system`  | GET    | CPU and RAM usage        |
| `/api/chat`    | POST   | Chat with JARVIS (Ollama)|
