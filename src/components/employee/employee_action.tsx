"use client";

import { deleteEmployee } from "@/lib/actions/employee/delete_employee";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import toast from "react-hot-toast";

export default function EmployeeActions({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    setLoading(true);

    const res = await deleteEmployee(id);

    setLoading(false);

    if (!res.success) {
      toast.error(res.message);
      return;
    }

    toast.success("Employee deleted successfully 🗑️");

    setTimeout(() => {
      setOpen(false);
    }, 700);
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="text-red-500 hover:text-red-600 text-sm font-medium transition"
      >
        Delete
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">

          <div className="bg-[#F9FAFB] p-4 sm:p-6 rounded-2xl w-full max-w-md mx-4">

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 text-center">

              <h2 className="text-2xl font-semibold text-[#383838] mb-2">
                Delete Employee
              </h2>

              <p className="text-sm text-gray-500 mb-6">
                Are you sure you want to delete this employee?  
                This action cannot be undone.
              </p>
             <div className="flex flex-col sm:flex-row justify-center gap-3">

                <div className="flex justify-between gap-9">
                    <button
                  onClick={() => setOpen(false)}
                  className="border border-gray-200 px-4 py-2 rounded-xl
                  hover:bg-gray-100 active:scale-95 transition text-sm"
                >
                  Cancel
                </button>

                <button
                  onClick={handleDelete}
                  disabled={loading}
                  className="flex items-center justify-center gap-2
                  bg-red-500 hover:bg-red-600 active:scale-95
                  disabled:opacity-60 disabled:cursor-not-allowed
                  text-white px-4 py-2 rounded-xl
                  transition-all duration-200
                  shadow-sm hover:shadow-md text-sm font-medium"
                >
                  <Trash2 size={16} />
                  {loading ? "Deleting..." : "Delete"}
                </button>
             </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}