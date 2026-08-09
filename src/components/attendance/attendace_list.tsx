"use client";

import { useEffect, useState } from "react";
import { getEmployees } from "@/lib/actions/employee/get_employee";
import AttendanceRow from "./attendace_row";
import AttendanceSearch from "./attendace_actions";


export default function AttendanceList() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    getEmployees().then(setEmployees);
  }, []);

  const filtered = employees.filter((emp, index) => {
    const code = `TH-EM-${String(index + 1).padStart(3, "0")}`;

    return (
      emp.name?.toLowerCase().includes(query.toLowerCase()) ||
      code.toLowerCase().includes(query.toLowerCase())
    );
  });

  return (
    <div className="bg-white rounded-2xl ring-1 ring-[#3ABBF9]/20 shadow-sm overflow-hidden mx-2 sm:mx-4">

      <div className="p-3 sm:p-4 border-b">
        <AttendanceSearch onSearch={setQuery} />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-xs sm:text-sm">

          <thead className="bg-[#3ABBF9] text-white">
            <tr>
              <th className="px-3 py-3 text-left">ID</th>
              <th className="px-3 py-3 text-left">Employee</th>
              <th className="px-3 py-3 text-left">Role</th>
              <th className="px-3 py-3 text-left">Status</th>
              <th className="px-3 py-3 text-left">View</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((emp, index) => (
              <AttendanceRow key={emp.id} emp={emp} index={index} />
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}