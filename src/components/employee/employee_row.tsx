import { Employee } from "@/lib/types/employee";
import EmployeeActions from "./employee_action";
import EmployeeEditModal from "./employee_edit-model";

interface props {
    emp: Employee;
}
export default function EmployeeRow({ emp }: props) {
    return (
        <tr className="border-t">
            <td className="py-3 text-xs-500">{emp.id.slice(0, 6)}</td>
            <td className="py-3">{emp.name}</td>
            <td>{emp.email ?? "-"}</td>
            <td>
                <span className="px-2 py-1 bg-blue-50 text-[#3ABBF9] rounded-lg text-xs">{emp.role}</span>
            </td>
            <td>
                {emp.dob && !isNaN(Date.parse(emp.dob))
                    ? new Date(emp.dob).toLocaleDateString()
                    : "-"}
            </td>

            <td>
                {emp.joiningDate && !isNaN(Date.parse(emp.joiningDate))
                    ? new Date(emp.joiningDate).toLocaleDateString()
                    : "-"}
            </td>
            <td className="flex gap-3 py-3">
                <EmployeeEditModal emp={emp} />
                <EmployeeActions id={emp.id} />
            </td>

        </tr>
    )
}