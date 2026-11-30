import { drizzle } from "drizzle-orm/libsql";
// Cara komunikasi dengan database
const dbFileName = Bun.env.DB_FILE_NAME
if (!dbFileName) { 
    throw Error ("DB FILE NAME is EMPTY")
}

export const db = drizzle(dbFileName)