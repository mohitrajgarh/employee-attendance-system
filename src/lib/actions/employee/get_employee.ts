"use server"

import { db } from "@/db";
import { employees } from "@/db/schema";
import { Employee } from "@/lib/types/employee";

export async function getEmployees(): Promise<Employee[]>{
  const data = await db.select().from(employees);
   return data as Employee[];

}