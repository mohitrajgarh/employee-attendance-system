"use server";

import { db } from "@/db";
import { employees } from "@/db/schema";
import { Role } from "@/lib/types/employee";
import { revalidatePath } from "next/cache";

type AddEmployeeResponse = {
    success: boolean;
    message: string;
};
const validRoles: Role[] = [
    "INTERN",
    "FRONTEND DEVELOPER",
    "BACKEND DEVELOPER",
    "FULL-STACK DEVELOPER",
    "UI/UX DESIGNER",
    "GRAPHIC DESIGNER",
    "MARKETING",
];

export async function addEmployee(formData: FormData): Promise<AddEmployeeResponse> {
    try {
        const name = formData.get("name") as string;
        const email = formData.get("email") as string;
        const phone = formData.get("phone") as string;
        const dob = formData.get("dob") as string;
        const joiningDate = formData.get("joiningDate") as string;

        const roleInput = formData.get("role");

        if (!validRoles.includes(roleInput as Role)) {
            return {
                success: false,
                message: "Invalid role selected",
            };
        }
        const role = roleInput as Role

        //  Server Validation
        if (!name || name.trim().length < 2) {
            return {
                success: false,
                message: "Name must be at least 2 characters",
            };
        }

        if (!dob) {
            return {
                success: false,
                message: "Date of birth is required",
            };
        }

        if (!joiningDate) {
            return {
                success: false,
                message: "Joining date is required",
            };
        }


        await db.insert(employees).values({
            id: crypto.randomUUID(),
            name,
            email: email || null,
            phone: phone || null,
            dob,
            joiningDate,
            role,
        });

        revalidatePath("/dashboard/employees");

        return {
            success: true,
            message: "Employee added successfully",
        };

    } catch (error) {
        console.error("Add Employee Error:", error);

        return {
            success: false,
            message: "Something went wrong. Please try again.",
        };
    }
}