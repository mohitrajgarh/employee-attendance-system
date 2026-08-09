"use client";

import { Employee } from "@/lib/types/employee";
import { markAttendance } from "@/lib/actions/attendance/mark_attendance";
import { useState } from "react";
import toast from "react-hot-toast";
import AttendanceActions from "./attendace_actions";

interface Props {
    emp: Employee;
    index: number;
}

export default function AttendanceRow({ emp, index }: Props) {
    const [loading, setLoading] = useState(false);

    async function handleMark(status: any) {
        setLoading(true);
        const res = await markAttendance(emp.id, status);
        setLoading(false);

        if (!res.success) {
            toast.error(res.message);
            return;
        }

        toast.success("Marked");
    }

    return (
        <tr className=" border-b border-[#3ABBF9]/20  hover:bg-gray-50">

            <td className="px-4 py-3 text-xs text-gray-400">
                TH-EM-{String(index + 1).padStart(3, "0")}

            </td>
            <td className="px-4 py-3">
                <div className="flex flex-col">
                    <span className="font-medium text-[#383838] text-sm">
                        {emp.name}
                    </span>
                </div>
            </td>

            <td className="px-4 py-3">
                <span className="px-2 py-1 bg-[#3ABBF9]/10 text-[#3ABBF9] rounded-lg text-xs font-medium">
                    {emp.role}
                </span>
            </td>

            <td className="px-4 py-3">
                <select
                    onChange={(e) => handleMark(e.target.value)}
                    className="px-3 py-2 text-sm rounded-xl 
            border border-[#3ABBF9]/60
            focus:outline-none focus:ring-1 focus:ring-[#3ABBF9]/30 
            
            transition"
                >
                    <option value="">Select</option>
                    <option value="PRESENT">Present</option>
                    <option value="ABSENT">Absent</option>
                    <option value="LEAVE">Leave</option>
                    <option value="HALF_DAY">Half Day</option>
                </select>
            </td>

            <td className="px-4 py-3">
                <button className="text-[#3ABBF9] text-sm">
                    View
                </button>
            </td>

        </tr>
    );
}