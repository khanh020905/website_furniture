# 🪑 Website Furniture

Full-stack furniture website built with **Next.js** + **Node.js Express API**.

## Tech Stack

| Layer    | Tech                                          |
| -------- | --------------------------------------------- |
| Frontend | Next.js, React, TypeScript, Tailwind CSS v4   |
| Animation| Framer Motion                                 |
| Backend  | Node.js, Express, TypeScript                  |

## Project Structure

```
WEBSITE-FURNITURE/
├── client/          # Next.js frontend (port 3000)
│   ├── src/
│   │   └── app/     # App Router pages & layouts
│   └── ...
├── server/          # Express API backend (port 5000)
│   ├── src/
│   │   ├── index.ts       # Server entry point
│   │   └── routes/        # API route handlers
│   └── ...
└── README.md
```

## Getting Started

### 1. Frontend (Next.js)

```bash
cd client
npm install      # already done
npm run dev      # → http://localhost:3000
```

### 2. Backend (Express API)

```bash
cd server
npm install      # already done
npm run dev      # → http://localhost:5000
```

### API Endpoints

| Method | Endpoint         | Description          |
| ------ | ---------------- | -------------------- |
| GET    | /api/health      | Health check         |
| GET    | /api/products    | Products (placeholder)|
