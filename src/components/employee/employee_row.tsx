import { Employee } from "@/lib/types/employee";
import EmployeeActions from "./employee_action";

interface props {
    emp: Employee;
}
export default function EmployeeRow({ emp }: props) {
    return (
        <tr className="border-t">
            <td className="py-3">{emp.name}</td>
            <td>{emp.email ?? "-"}</td>
            <td>
                <span className="px-2 py-2BBF9] rounded-lg text-xs">{emp.role}</span>
            </td>
            <td>{emp.joiningDate ?? "-"}</td>
            <td>
                <EmployeeActions id={emp.id} />
            </td>

        </tr>
    )
}