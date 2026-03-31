import { Role } from "@/lib/types/employee";
import { pgTable, text, timestamp } from "drizzle-orm/pg-core";


export const employees = pgTable( "employees", {
    id: text("id").primaryKey(),
    name: text("name"),
    email: text("email"),
    phone: text("phone"),
    dob: text("dob"),
    joiningDate: text("joining_date"),
    role: text("role").$type<Role>(),
    createdAt: timestamp("created_at").defaultNow(),

});