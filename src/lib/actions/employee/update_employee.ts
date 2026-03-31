"use server"
import { db } from "@/db";
import { employees } from "@/db/schema";
import { eq } from "drizzle-orm";


export async function updateEmployee( id: string, formData: FormData) {
    await db.update(employees).set({
        name: formData.get("name") as string,
        email:formData.get("email") as string,
        phone:formData.get("phone") as string,
        dob: formData.get("dob") as string ,
        joiningDate: formData.get("joiningDate") as string,
        role: formData.get("role") as string,
    })
    .where(eq(employees.id, id));
}