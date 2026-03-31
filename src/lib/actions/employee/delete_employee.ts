"use server";

import { db } from "@/db";
import { employees } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

type DeleteEmployeeResponse = {
  success: boolean;
  message: string;
};

export async function deleteEmployee(
  id: string
): Promise<DeleteEmployeeResponse> {
  try {
    if (!id) {
      return {
        success: false,
        message: "Invalid employee ID",
      };
    }
    const res = await db
      .delete(employees)
      .where(eq(employees.id, id));

    if (!res) {
      return {
        success: false,
        message: "Employee not found",
      };
    }

    revalidatePath("/dashboard/employees");

    return {
      success: true,
      message: "Employee deleted successfully",
    };

  } catch (error) {
    console.error("Delete Employee Error:", error);

    return {
      success: false,
      message: "Something went wrong while deleting",
    };
  }
}