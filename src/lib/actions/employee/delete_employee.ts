"use server"

import { db } from "@/db"
import { employees } from "@/db/schema"
import { eq } from "drizzle-orm";

export async function deleteEmployee(id: string) {
    await db.delete(employees).where(eq(employees.id, id));

}