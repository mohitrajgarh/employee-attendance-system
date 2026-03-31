 "use client"
import { deleteEmployee } from "@/lib/actions/employee/delete_employee";
import { useState } from "react";



export default function EmployeeActions({ id }: { id: string }) {
    const [open, setOpen] = useState(false);
    
    async function handleDelete() {
    const res = await deleteEmployee(id);

    if (!res.success) {
      alert(res.message);
      return;
    }
  }
    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="text-red-500 text-sm"
            >
                Delete
            </button>

            {open && (
                <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-6 w-[90%] max-w-sm">
                        <h2 className="text-lg font-semibold mb-3">Confirm Delete</h2>

                        <p className="text-sm text-gray-500 mb-4">
                            Are you sure you want to delete this employee?
                        </p>

                       <div className="flex justify-end gap-6">
                         <button
                            onClick={() => setOpen(false)}
                            className="px-3 py-1 border rounded-lg"
                        >
                            cancle
                        </button>
                        <button
                        onClick={handleDelete}
                        className="px-3 py-1 bg-red-500 text-white rounded-lg"
                        >
                           Confirm Delete
                        </button>
                       </div>
                    </div>
                </div>
            )}
        </>
    );
}