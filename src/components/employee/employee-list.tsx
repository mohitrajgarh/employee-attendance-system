import { getEmployees } from "@/lib/actions/employee/get_employee";
import EmployeeRow from "./employee_row";

export default async function EmployeeList() {
  const employee = await getEmployees();

  return (
    <div
      className="bg-white rounded-2xl ring-1 ring-[#3ABBF9]/20  shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)]
      transition-all duration-300 
      overflow-hidden mx-2 sm:mx-4"
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-xs sm:text-sm">

          <thead className="bg-[#3ABBF9] text-white">
            <tr className="font-semibold tracking-wide">

              <th className="px-2 sm:px-4 py-3 sm:py-5 text-left rounded-tl-2xl">
                Employee ID
              </th>

              <th className="px-2 sm:px-4 py-3 sm:py-5 text-left">
                Full Name
              </th>

              <th className="px-2 sm:px-4 py-3 sm:py-5 text-left">
                Email
              </th>

              <th className="px-2 sm:px-4 py-3 sm:py-5 text-left">
                Role
              </th>

              <th className="px-2 sm:px-4 py-3 sm:py-5 text-left">
                DOB
              </th>

              <th className="px-2 sm:px-4 py-3 sm:py-5 text-left">
                Joining
              </th>

              <th className="px-2 sm:px-4 py-3 sm:py-5 text-left rounded-tr-2xl">
                Actions
              </th>

            </tr>
          </thead>

          <tbody>
            {employee.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-6 text-gray-400">
                  No employees found
                </td>
              </tr>
            ) : (
              employee.map((emp, index) => (
                <EmployeeRow key={emp.id} emp={emp} index={index} />
              ))
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}