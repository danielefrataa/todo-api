import { 
 createTodos,
 getTodosById,
 updateTodos,
 deleteTodos,
 getTodosRepo
} from "./todos.repository"
import type { TodoData, UpdateTodoData } from "./todos.types"



export function listTodos() { 
    return getTodosRepo()
}

export function getTodo(todoId: number) { 
    return getTodosById(todoId)
}

export function insertTodo(todo: TodoData)  {
    if (!todo.title || !todo.content)  {
        return Response.json (
            { message: "title and body is empty" },
            { status: 400}
        )
    }
return createTodos(todo);
}

export function changeTodo(todoId: number, todoData: UpdateTodoData) { 
    return updateTodos(todoId, todoData)
}

export function removeTodo(todoId: number) { 
    return deleteTodos(todoId)
}