import {
  insertTodo,
  getTodo,
  changeTodo,
  removeTodo,
  listTodos,
} from "./db/todos.services";

const server = Bun.serve({
  port: 8000,
  routes: {
    "/": { 
      GET: () => new Response(Bun.file("public/index.html")),
    },
    "/todos": {
      GET: async () => {
        const todos = await listTodos();
        return Response.json(
          { message: "Get todos is success", data: todos },
          { status: 200 },
        );
      },
      POST: async (req) => {
        const body = (await req.json()) as {
          title: string;
          content: string;
        };
        if (!body.title || !body.content) {
          return Response.json(
            { error: "Title or content is empty" },
            { status: 400 },
          );
        }

        const newTodo = await insertTodo(body);
        return Response.json(
          { message: "Data was created", data: newTodo },
          { status: 201 },
        );
      },
    },
    "/todos/:id": {
      GET: async (req) => {
        const todoId = Number(req.params.id);
        if (!Number.isInteger(todoId)) {
          return Response.json({ message: "Invalid id" }, { status: 400 });
        }

        const todo = await getTodo(todoId);
        if (!todo) {
          return Response.json({ message: "Todo not found" }, { status: 404 });
        }

        return Response.json({ data: todo }, { status: 200 });
      },
      PATCH: async (req) => {
        const todoId = Number(req.params.id);
        if (!Number.isInteger(todoId)) {
          return Response.json({ message: "Invalid id" }, { status: 400 });
        }

        const body = (await req.json()) as {
          title?: string;
          content?: string;
        };
        if (!body.title && !body.content) {
          return Response.json(
            { message: "Title or content is required" },
            { status: 400 },
          );
        }

        const todo = await changeTodo(todoId, body);
        if (!todo) {
          return Response.json({ message: "Todo not found" }, { status: 404 });
        }

        return Response.json(
          { message: "Update successfully", data: todo },
          { status: 200 },
        );
      },
      DELETE: async (req) => {
        const todoId = Number(req.params.id);
        if (!Number.isInteger(todoId)) {
          return Response.json({ message: "Invalid id" }, { status: 400 });
        }

        const deleted = await removeTodo(todoId);
        if (!deleted) {
          return Response.json({ message: "Todo not found" }, { status: 404 });
        }

        return new Response(null, { status: 204 });
      },
    },
  },
});

console.log(`Server bejalan di ${server.port}`);