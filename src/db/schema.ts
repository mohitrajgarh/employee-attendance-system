import { Role } from "@/lib/types/employee";
import { pgTable, text, timestamp } from "drizzle-orm/pg-core";


export const employees = pgTable("employees", {
    id: text("id").primaryKey(),
    name: text("name"),
    email: text("email"),
    phone: text("phone"),
    dob: text("dob"),
    joiningDate: text("joining_date"),
    role: text("role").$type<Role>(),
    createdAt: timestamp("created_at").defaultNow(),

});


export const attendance = pgTable("attendance", {
    id: text("id").primaryKey(),
    employeeId: text("employee_id").references(() => employees.id).notNull(),
    date: text("date").notNull(),
    status: text("status").notNull(),
    checkIn: text("check_in"),
    checkOut: text("check_out"),
    createdAt: timestamp("created_at").defaultNow(),
});