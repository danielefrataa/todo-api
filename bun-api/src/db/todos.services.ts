import { 
 createTodos,
 getTodosById,
 updateTodos,
 deleteTodos,
 getTodosRepo
} from "./todos.repository"
import type { TodoData, UpdateTodoData } from "./todos.types"

function json<T>(data: T, status?: number) { 
    return Response.json(data, { status })
}

function error(error: string, status: number =  400){ 
    return Response.json({ error }, { status })
}

export async function listTodos() { 
    const todos = await getTodosRepo(); 
    return json(todos)
}

export async function getTodo(todoId: number) { 
    const todo = await getTodosById(todoId)
    if (!todo) {
        return Response.json({ message: "Todo not found" }, { status: 404 });
    }
    return json(todo)
}

export async function insertTodo(req: Request)  {
    const body = await req.json() as TodoData
    if (!todo.title || !todo.content)  {
        return error ("title and description can't be empty")
    }
    const newTodo = await createTodos(todo)
    return json (newTodo, 201)
}

export async function changeTodo(todoId: number, todoData: UpdateTodoData) { 
    const todo = await getTodosById(todoId);
    if (!todo) {
        return error("Todo is not found", 404);
    }
    const updateTodo = await updateTodos(todoId,todoData)
    return json (updateTodo)
}

export function removeTodo(todoId: number) { 
    const todo = 
      if (!Number.isInteger(todoId)) {
          return error({ message: "Invalid id" }, { status: 400 });
        }

        const deleted = await removeTodo(todoId);
        if (!deleted) {
          return Response.json({ message: "Todo not found" }, { status: 404 });
        }
    return deleteTodos(todoId)
}