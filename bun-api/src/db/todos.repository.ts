import { eq } from "drizzle-orm";
import { db } from "./db";
import { todosTable } from "./schema";
import type { TodoData, UpdateTodoData } from "./todos.types";

export async function getTodosRepo() {
  const todo = await db.select().from(todosTable);
  return todo
}

export async function getTodosById(todoId: number) {
  const [todo] = await db
    .select()
    .from(todosTable)
    .where(eq(todosTable.id, todoId));
  return todo;
}

export async function createTodos(todoData: TodoData) {
  const [newTodo] = await db
    .insert(todosTable)
    .values({ title: todoData.title, content: todoData.content })
    .returning();
  return newTodo;
}

export async function updateTodos(todoId: number, todoData: UpdateTodoData) {
  const [updatedTodo] = await db
    .update(todosTable)
    .set({ title: todoData.title, content: todoData.content })
    .where(eq(todosTable.id, todoId))
    .returning();
  return updatedTodo;
}

export async function deleteTodos(todoId: number) {
  const [deletedTodo] = await db
    .delete(todosTable)
    .where(eq(todosTable.id, todoId))
    .returning();
  return deletedTodo;
}