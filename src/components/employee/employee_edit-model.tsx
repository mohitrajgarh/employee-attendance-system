"use client";

import { updateEmployee } from "@/lib/actions/employee/update_employee";
import { Employee } from "@/lib/types/employee";
import { useState } from "react";

interface Errors {
  name?: string;
  email?: string;
  phone?: string;
  dob?: string;
  joiningDate?: string;
}

export default function EmployeeEditModal({ emp }: { emp: Employee }) {
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  async function handleSubmit(formData: FormData) {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const dob = formData.get("dob") as string;
    const joiningDate = formData.get("joiningDate") as string;

    const newErrors: Errors = {};

    // validation
    if (!name || name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Invalid email";
    }

    if (phone && !/^[0-9]{10}$/.test(phone)) {
      newErrors.phone = "Phone must be 10 digits";
    }

    if (!dob) {
      newErrors.dob = "DOB required";
    }

    if (!joiningDate) {
      newErrors.joiningDate = "Joining date required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    const res = await updateEmployee(emp.id, formData);

    if (!res.success) {
      alert(res.message); 
      return;
    }

    setOpen(false);
  }

  function clearError(field: keyof Errors) {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="text-blue-500 text-sm"
      >
        Edit
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">

          <div className="bg-white rounded-2xl p-6 w-full max-w-lg">

            <h2 className="text-lg font-semibold mb-4">
              Edit Employee
            </h2>

            <form action={handleSubmit} className="space-y-3">

              {/* NAME */}
              <div>
                <input
                  name="name"
                  defaultValue={emp.name ?? ""}
                  onChange={() => clearError("name")}
                  className="w-full p-2 border rounded-lg"
                />
                {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
              </div>

              {/* EMAIL */}
              <div>
                <input
                  name="email"
                  defaultValue={emp.email ?? ""}
                  onChange={() => clearError("email")}
                  className="w-full p-2 border rounded-lg"
                />
                {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
              </div>

              {/* PHONE */}
              <div>
                <input
                  name="phone"
                  defaultValue={emp.phone ?? ""}
                  onChange={() => clearError("phone")}
                  className="w-full p-2 border rounded-lg"
                />
                {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
              </div>

              {/* DOB */}
              <div>
                <input
                  name="dob"
                  type="date"
                  defaultValue={emp.dob?.slice(0, 10) ?? ""}
                  onChange={() => clearError("dob")}
                  className="w-full p-2 border rounded-lg"
                />
                {errors.dob && <p className="text-red-500 text-xs">{errors.dob}</p>}
              </div>

              {/* JOINING */}
              <div>
                <input
                  name="joiningDate"
                  type="date"
                  defaultValue={emp.joiningDate?.slice(0, 10) ?? ""}
                  onChange={() => clearError("joiningDate")}
                  className="w-full p-2 border rounded-lg"
                />
                {errors.joiningDate && <p className="text-red-500 text-xs">{errors.joiningDate}</p>}
              </div>

              {/* ROLE */}
              <select
                name="role"
                defaultValue={emp.role ?? ""}
                className="w-full p-2 border rounded-lg"
              >
                <option>INTERN</option>
                <option>FRONTEND DEVELOPER</option>
                <option>BACKEND DEVELOPER</option>
              </select>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="border px-3 py-1 rounded-lg"
                >
                  Cancel
                </button>

                <button className="bg-[#3ABBF9] text-white px-3 py-1 rounded-lg">
                  Update
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </>
  );
}