import { deleteEmployee } from "@/lib/actions/employee/delete_employee";

interface porps {
    id: string;
}

export default function EmployeeActions( {id} : porps) {
    return (
        <form action={deleteEmployee.bind(null, id)} >
            <button className="text-red-500 hover:underline text-sm">
                Delete
            </button>
        </form>
    );
}