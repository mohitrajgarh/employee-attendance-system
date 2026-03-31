"use server"

import { db } from "@/db";
import { employees } from "@/db/schema";
import { InferSelectModel } from "drizzle-orm";

type Employee = InferSelectModel<typeof employees>;

export async function getEmployees(): Promise<Employee[]> {
    try {
        const data = await db.select().from(employees);

        if (!data) {
            return [];
        }

        return data;

    } catch (error) {
        console.error("Get Employees Error:", error);

        return [];
    }
}