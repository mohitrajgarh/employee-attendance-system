"use client"
import { updateEmployee } from "@/lib/actions/employee/update_employee";
import { Employee } from "@/lib/types/employee";
import { useState } from "react";


export default function EmployeeEditModal({ emp }: { emp: Employee }) {
    const [open, setOpen] = useState(false);
    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="text-blue-500 text-sm"
            >
                Edit
            </button>

            {open && (
                <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">

                    <div className="bg-white rounded-2xl p-6 w-full max-w-lg">
                        <h2 className="text-lg font-semibold mb-4">
                            Edit Employee
                        </h2>

                        <form
                            action={updateEmployee.bind(null, emp.id)}
                            className="space-y-3"
                        >
                            <input
                                name="name"
                                defaultValue={emp.name ?? ""}
                                className="w-full p-2 border rounded-lg"
                            />

                            <input
                                name="email"
                                defaultValue={emp.email ?? ""}
                                className="w-full p-2 border rounded-lg"
                            />

                            <input
                                name="phone"
                                defaultValue={emp.phone ?? ""}
                                className="w-full p-2 border rounded-lg"
                            />

                            <input
                                name="dob"
                                type="date"
                                defaultValue={emp.dob?.slice(0, 10) ?? ""}
                                className="w-full p-2 border rounded-lg"
                            />

                            <input
                                name="joiningDate"
                                type="date"
                                defaultValue={emp.joiningDate?.slice(0, 10) ?? ""}
                                className="w-full p-2 border rounded-lg"
                            />
                            <select
                                name="role"
                                defaultValue={emp.role ?? ""}
                                className="w-full p-2 border rounded-lg"
                            >
                                <option>INTERN</option>
                                <option>FRONTEND DEVELOPER</option>
                                <option>BACKEND DEVELOPER</option>
                                <option>FULL-STACK DEVELOPER</option>
                                <option>UI/UX DESIGNER</option>
                                <option>GRAPHIC DESIGNER</option>
                                <option>MARKETING</option>
                            </select>

                            <div className="flex justify-end gap-2">
                                <button
                                    type="button"
                                    onClick={() => setOpen(false)}
                                    className="border px-3 py-1 rounded-lg"
                                >
                                    Cancle
                                </button>
                                <button className="bg-[#3ABBF9] text-white px-3 py-1 rounded-lg">
                                    Update
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    )
}