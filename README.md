# Task Management REST API

Node.js + Express + PostgreSQL + Sequelize + Docker assessment solution.

## Stack

- Node.js
- Express.js
- PostgreSQL
- Sequelize ORM
- JWT authentication
- Docker / Docker Compose
- Manual validation
- Global error handling
- Soft delete
- Search, filtering, pagination and sorting

## Run with Docker

1. Copy `.env.example` to `.env`.
2. Run:

```bash
docker compose up --build
```

3. In another terminal, seed the sample user:

```bash
docker compose exec api npm run seed
```

API:

`http://localhost:5000`

Health:

`GET /health`

## Sample Login

`POST /api/login`

```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

Use the returned JWT as:

```text
Authorization: Bearer <token>
```

## APIs

### Login

`POST /api/login`

### List tasks

`GET /api/tasks`

Query parameters:

- `page=1`
- `limit=10`
- `status=TODO`
- `search=meeting`
- `sortBy=createdAt`
- `sortOrder=DESC`

Example:

`GET /api/tasks?page=1&limit=10&status=TODO&search=meeting&sortBy=createdAt&sortOrder=DESC`

### Create task

`POST /api/tasks`

```json
{
  "title": "Complete assessment",
  "description": "Finish Task Management API",
  "status": "TODO"
}
```

### Get task

`GET /api/tasks/:id`

### Update task

`PUT /api/tasks/:id`

```json
{
  "title": "Complete assessment today",
  "status": "IN_PROGRESS"
}
```

### Delete task

`DELETE /api/tasks/:id`

Delete is implemented as a soft delete using Sequelize `paranoid`.

## Response formats

Success:

```json
{
  "success": true,
  "message": "Task fetched successfully",
  "data": {}
}
```

Error:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "title": "Title is required"
  }
}
```

Warning:

```json
{
  "success": true,
  "warning": true,
  "message": "Example warning",
  "data": null
}
```

## Project structure

```text
src/
├── config/
│   ├── constants.js
│   ├── database.js
│   └── env.js
├── controllers/
│   ├── auth.controller.js
│   └── task.controller.js
├── database/
│   └── seed.js
├── helpers/
│   └── validation.helper.js
├── middlewares/
│   ├── auth.middleware.js
│   ├── error.middleware.js
│   └── not-found.middleware.js
├── models/
│   ├── index.js
│   ├── task.model.js
│   └── user.model.js
├── repositories/
│   ├── base.repository.js
│   ├── task.repository.js
│   └── user.repository.js
├── routes/
│   ├── auth.routes.js
│   ├── index.js
│   └── task.routes.js
├── services/
│   ├── auth.service.js
│   └── task.service.js
├── utils/
│   ├── app-error.js
│   └── response.js
├── app.js
└── server.js
```

## Assessment mapping

- Dockerfile: done
- docker-compose.yml: done
- Environment variables: done
- PostgreSQL volume: done
- users/tasks tables: done
- PK/FK: done
- Sample user: done
- JWT login: done
- Task CRUD: done
- Manual validation: done
- Standard responses: done
- Global error handling: done
- Search by title: done
- Filter by status: done
- Pagination: done
- Bonus soft delete: done
- Bonus sorting: done
