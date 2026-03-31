import EmployeeList from "@/components/employee/employee-list";
import EmployeeFormModel from "@/components/employee/employee_form_model";


export default function Page() {
    return (
        <div className="p-6 space-y-6">

            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-semibold text-[#383838]">
                    Employees Data
                </h1>

                <EmployeeFormModel />
            </div>

            <EmployeeList />
        </div>
    );
}