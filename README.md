# SpurQuality API

A minimal Node + Express + Mongoose API scaffold with a clean separation of routes, controllers, services and repositories.

Quick start

1. Copy `.env.example` to `.env` and edit `MONGO_URI` if needed.
2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
npm start
# or for development with auto-reload
npm run dev
```

API overview

- GET / -> health check
- GET /api/users -> list users
- POST /api/users -> create user { name, email }
- GET /api/users/:id -> get user
- PUT /api/users/:id -> update user
- DELETE /api/users/:id -> delete user

Project structure

- `src/config` - DB connection
- `src/models` - Mongoose schemas
- `src/repos` - data access (mongoose operations)
- `src/services` - business logic
- `src/controllers` - request handlers
- `src/routes` - express routes
