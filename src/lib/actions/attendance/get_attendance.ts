"use server";

import { db } from "@/db";
import { attendance } from "@/db/schema";

export async function getTodayAttendance() {
  const today = new Date().toISOString().split("T")[0];

  return await db.select().from(attendance);
}