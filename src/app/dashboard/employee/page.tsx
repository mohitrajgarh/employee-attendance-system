import EmployeeList from "@/components/employee/employee-list";
import EmployeeFormModel from "@/components/employee/employee_form_model";

export default function Page() {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">

        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-[#383838]">
            Employees
          </h1>
          <p className="text-sm text-gray-500">
            Manage your team members and their details
          </p>
        </div>

        <EmployeeFormModel />
      </div>

      <EmployeeList />

    </div>
  );
}