import { getEmployees } from "@/lib/actions/employee/get_employee"
import { Employee } from "@/lib/types/employee"
import EmployeeRow from "./employee_row";


export default async function EmployeeList() {
    const employees: Employee[] = await getEmployees();

    return (
        <div className="bg-white rounded-2xl shadow-sm p-4 overflow-x-auto">
            <table className="w-full text-sm">

                <thead>
                    <tr className="text-left text-gray-500">
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>DOB</th>
                        <th>Joining</th>
                        <th>Actions</th>
                    </tr>

                </thead>
                <tbody>
                    {employees.map((emp) => (
                        <EmployeeRow key={emp.id} emp={emp} />
                    ))}
                </tbody>
            </table>
        </div>
    )
}