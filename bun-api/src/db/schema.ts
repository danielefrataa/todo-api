import { int, sqliteTable, text } from 'drizzle-orm/sqlite-core'


export const todosTable  = sqliteTable("todos", { 
    id: int("id").primaryKey({ autoIncrement: true }),
    title: text("title").notNull(), 
    content: text("content").notNull()
})