import {
  insertTodo,
  getTodo,
  changeTodo,
  removeTodo,
  listTodos,
} from "./db/todos.services";
import type { TodoData, UpdateTodoData } from "./db/todos.types";

const server = Bun.serve({
  port: 8000,
  routes: {
    "/": { 
      GET: () => new Response(Bun.file("public/index.html")),
    },
    "/todos": {
      GET: async () => listTodos(),
      POST: async (req) => insertTodo(req),
  },
    "/todos/:id": {
      GET: async (req) => { 
        const todoId = req.params.id
        return getTodo(Number(todoId))
      },
      PATCH: async (req) => {
        const todoId = req.params.id
        const body = (await req.json()) as UpdateTodoData
        const todo = await changeTodo(Number(todoId), body)
        return todo
      },
      DELETE: async (req) => {
        const todoId = req.params.id;
        return removeTodo(Number(todoId));
      },
    },
  },
});

console.log(`Server bejalan di ${server.port}`);