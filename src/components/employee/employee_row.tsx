import { Employee } from "@/lib/types/employee";
import EmployeeActions from "./employee_action";
import EmployeeEditModal from "./employee_edit-model";

interface Props {
  emp: Employee;
  index: number;
}

export default function EmployeeRow({ emp, index }: Props) {
  return (
    <tr className="border-b hover:bg-gray-50 transition">

      <td className="py-2 sm:py-3 px-2 sm:px-4 text-[11px] sm:text-xs text-gray-500">
        {`TH-EM-${String(index + 1).padStart(3, "0") }`}
      </td>

      <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-[#383838]">
        {emp.name ?? "-"}
      </td>

      <td className="py-2 sm:py-3 px-2 sm:px-4 text-[11px] sm:text-sm text-gray-500 truncate max-w-[140px] sm:max-w-none">
        {emp.email ?? "-"}
      </td>

      <td className="py-2 sm:py-3 px-2 sm:px-4">
        <span className="px-2 py-1 bg-[#3ABBF9]/10 text-[#3ABBF9] rounded-lg text-[10px] sm:text-xs font-medium">
          {emp.role ?? "-"}
        </span>
      </td>

      <td className="py-2 sm:py-3 px-2 sm:px-4 text-[11px] sm:text-sm text-gray-500">
        {emp.dob && !isNaN(Date.parse(emp.dob))
          ? new Date(emp.dob).toLocaleDateString()
          : "-"}
      </td>

      <td className="py-2 sm:py-3 px-2 sm:px-4 text-[11px] sm:text-sm text-gray-500">
        {emp.joiningDate && !isNaN(Date.parse(emp.joiningDate))
          ? new Date(emp.joiningDate).toLocaleDateString()
          : "-"}
      </td>

      <td className="py-2 sm:py-3 px-2 sm:px-4">
        <div className="flex items-center gap-2 sm:gap-3">
          <EmployeeEditModal emp={emp} />
          <EmployeeActions id={emp.id} />
        </div>
      </td>

    </tr>
  );
}