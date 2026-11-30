# Todos API

## Project Structure

```
src/
├── index.ts              # routes / presentation layer
├── db/
│   ├── db.ts             # database connection
│   ├── schema.ts         # table definitions
│   ├── todos.repository.ts   # database queries
│   ├── todos.services.ts     # business logic
│   └── todos.types.ts        # TypeScript types
public/
└── index.html            # frontend

## API Endpoints

| Method | Endpoint     | Description       | Success |
|--------|--------------|-------------------|---------|
| GET    | `/todos`     | Get all todos     | 200     |
| POST   | `/todos`     | Create a todo     | 201     |
| GET    | `/todos/:id` | Get one todo      | 200     |
| PATCH  | `/todos/:id` | Update a todo     | 200     |
| DELETE | `/todos/:id` | Delete a todo     | 204     |
