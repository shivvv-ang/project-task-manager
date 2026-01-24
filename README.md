
# Project & Task Management System

A full-stack Project & Task Management application designed to manage projects, tasks, and exports with a focus on clean backend architecture, background job processing, caching, and a maintainable, responsive frontend built using modern React patterns.

---

## Tech Stack

### Backend
- Node.js
- Express
- TypeScript (`strict: true`)
- PostgreSQL
- Prisma ORM
- Redis (cache + queue backend)
- Bull / BullMQ (background jobs)
- JWT Authentication
- Zod (request validation)
- Winston (logging)

### Frontend
- React 18
- TypeScript
- TailwindCSS
- TanStack Query (React Query)
- React Router

---

## Features

- User authentication (Register / Login)
- Project & task management
- Task assignment, status & priority handling
- Redis caching using cache-aside pattern
- Background export processing via Bull queue
- JSON project export
- Export status tracking
- Responsive UI with proper loading & error states

---

## Folder Structure

```
project-root/
├── backend/
│   ├── logs/                   # Application logs
│   ├── exports/                # Generated export files
│   ├── src/
│   │   ├── config/             # Environment, DB, Redis, JWT config
│   │   ├── controllers/        # HTTP controllers
│   │   ├── routes/             # Express routes
│   │   ├── services/           # Business logic
│   │   ├── prisma/             # Prisma schema & migrations
│   │   ├── utils/              # Shared utilities
│   │   ├── validation/         # Zod schemas
│   │   ├── worker/             # Bull queue workers
│   │   └── index.ts            # App entry point
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── api/                # API client functions
│   │   ├── assets/             # Static assets
│   │   ├── components/         # Reusable UI components
│   │   ├── hooks/              # Custom hooks
│   │   ├── pages/              # Page components
│   │   ├── services/           # API / business helpers
│   │   ├── types/              # Shared TypeScript types
│   │   ├── utils/              # Frontend utilities
│   │   ├── validation/         # Client-side validation
│   │   └── App.tsx
│   ├── package.json
│   └── tsconfig.json
│
├── DESIGN.md
├── README.md
```

---

## Getting Started (Local Setup)

### Prerequisites
- Node.js (v18+)
- PostgreSQL
- Redis

---

### Backend Setup

```bash
cd backend
npm install
```

Create `.env` file using `.env.example`.

```bash
npx prisma migrate dev
npm run dev
```

Backend will start on the configured port.

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will start on `http://localhost:5173` (or configured port).

---

## Environment Variables

### Backend

```env
NODE_ENV=development
PORT=4000

DATABASE_URL=postgresql://postgres:password@localhost:5432/task_manager

JWT_SECRET=supersecretjwt
JWT_EXPIRES_IN=1d

REDIS_URL=redis://127.0.0.1:6379

REDIS_HOST=127.0.0.1
REDIS_PORT=6379 
REDIS_PASSWORD=

FRONTEND_DEV_ORIGIN=http://localhost:5173
FRONTEND_LIVE_ORIGIN=https://your-frontend-domain.com
```

### Frontend

```env
VITE_API_BASE_URL=
```

---

## Assumptions & Notes

- Authentication is JWT-based and stateless
- Redis is used both for caching and queue processing
- Export files are stored locally for simplicity
- UI prioritizes clarity and responsiveness over heavy animations
- Chose JSON over CSV for the export due to the complexity of handling multiple data structures (project details, tasks, and summary statistics). Attempting to merge this data into a single CSV file with multiple headers was problematic, so the decision was made to use JSON for easier structuring and export.

--- 

