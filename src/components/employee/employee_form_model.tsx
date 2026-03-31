"use client"
import { addEmployee } from "@/lib/actions/employee/add_employee";
import { useState } from "react"



export default function EmployeeFormModel() {
    const [open, setopen] = useState(false);
    return (
        <>
            <button
                onClick={() => setopen(true)}
                className="bg-[#3ABBF9] text-white px-4 py-2 rounded-xl"
            >
                +Add employee
            </button>
            {open && (
                <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-lg">
                        <h2 className="text-lg font-semibold mb-4">
                            ADD Employee
                        </h2>

                        <form action={addEmployee}
                            className="space-y-3"
                        >
                            <input name="name" placeholder="Enter Employee Name"
                                className="w-full p-2 border rounded-lg"
                            />

                            <input name="email" placeholder=" Enter Email"
                                className="w-full p-2 border rounded-lg"
                            />
                            <input name="phone" placeholder="phone"
                                className="w-full p-2 border rounded-lg"
                            />
                            <input
                                name="dob"
                                type="date" 
                                required
                                placeholder="date of birth"
                                className="w-full p-2 border rounded-lg"
                            />
                            <input
                                name="joiningDate"
                                type="date"
                                required
                                placeholder="Joiningdate"
                                className="w-full p-2 border rounded-lg"
                            />
                            <select name="role" className="w-full p-2 border rounded-lg">
                                <option>INTERN</option>
                                <option>FRONTEND</option>
                                <option>BACKEND</option>
                                <option>FULLSTACK</option>
                                <option>DESIGNER</option>
                            </select>

                            <div className="flex justify-end gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setopen(false)}
                                    className="px-4 py-2 border rounded-xl"
                                >
                                    cancle
                                </button>
                                <button
                                    type="submit"
                                    className="bg-[#3ABBF9] text-white px-4 py-2 rounded-xl"
                                >
                                    Save
                                </button>
                            </div>

                        </form>

                    </div>

                </div>
            )}
        </>
    )
}