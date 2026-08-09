"use server";

import { db } from "@/db";
import { attendance } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { AttendanceStatus } from "@/lib/types/attendance";

type Response = {
  success: boolean;
  message: string;
};

export async function markAttendance(
  employeeId: string,
  status: AttendanceStatus
): Promise<Response> {
  try {
    const today = new Date().toISOString().split("T")[0];
    const now = new Date().toISOString(); // ✅ FIX

    const existing = await db
      .select()
      .from(attendance)
      .where(
        and(
          eq(attendance.employeeId, employeeId),
          eq(attendance.date, today)
        )
      );

    if (existing.length > 0) {
      const record = existing[0];

      if (record.checkIn && !record.checkOut) {
        await db
          .update(attendance)
          .set({
            status,
            checkOut: now,
          })
          .where(eq(attendance.id, record.id));

        return { success: true, message: "Check-out marked" };
      }

      await db
        .update(attendance)
        .set({ status })
        .where(eq(attendance.id, record.id));

      return { success: true, message: "Attendance updated" };
    }

    await db.insert(attendance).values({
      id: crypto.randomUUID(),
      employeeId,
      date: today,
      status,
      checkIn: now,
    });

    return { success: true, message: "Check-in marked" };

  } catch (error) {
    console.error(error);
    return { success: false, message: "Something went wrong" };
  }
}