"use server"


import { db } from "@/db";
import { employees } from "@/db/schema";
import { v4 as uuid } from "uuid";

export async function addEmployee(formData: FormData): Promise<void> {
    await db.insert(employees).values({
        id: uuid(),
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        phone: formData.get("phone") as string,
        dob: formData.get("dob") as string || null,
        joiningDate: formData.get("joiningDate") as string || null,
        role: formData.get("role") as string,
    });
}