"use client";

import { updateEmployee } from "@/lib/actions/employee/update_employee";
import { Employee } from "@/lib/types/employee";
import { useState } from "react";
import { User, Mail, Phone, Calendar } from "lucide-react";
import toast from "react-hot-toast";

interface Errors {
  name?: string;
  email?: string;
  phone?: string;
  dob?: string;
  joiningDate?: string;
}

export default function EmployeeEditModal({ emp }: { emp: Employee }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  async function handleSubmit(formData: FormData) {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const dob = formData.get("dob") as string;
    const joiningDate = formData.get("joiningDate") as string;

    const newErrors: Errors = {};

    if (!name || name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Invalid email";
    }

    if (phone && !/^[0-9]{10}$/.test(phone)) {
      newErrors.phone = "Phone must be 10 digits";
    }

    if (!dob) newErrors.dob = "DOB required";
    if (!joiningDate) newErrors.joiningDate = "Joining date required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    const res = await updateEmployee(emp.id, formData);

    setLoading(false);

    if (!res.success) {
      toast.error(res.message);
      return;
    }

    toast.success("Employee updated successfully ");

    setTimeout(() => {
      setOpen(false);
    }, 800);
  }

  function clearError(field: keyof Errors) {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  return (
    <>
      {/* EDIT BUTTON */}
      <button
        onClick={() => setOpen(true)}
        className="text-[#3ABBF9] hover:underline text-sm"
      >
        Edit
      </button>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">

          <div className="bg-[#F9FAFB] p-4 sm:p-6 rounded-2xl w-full max-w-3xl mx-4
          transform transition-all duration-800 translate-y-0 opacity-100">

            {/* CARD */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">

              <h2 className="text-2xl font-semibold text-[#383838] mb-6 text-center">
                Edit Employee
              </h2>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSubmit(new FormData(e.currentTarget));
                }}
                className="space-y-4"
              >

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  {/* NAME */}
                  <div>
                    <label className="text-sm text-gray-600 mb-1 block">Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        name="name"
                        defaultValue={emp.name ?? ""}
                        onChange={() => clearError("name")}
                        className="w-full pl-10 py-2.5 border border-gray-200 rounded-xl
                        focus:outline-none focus:border-[#3ABBF9]
                        focus:ring-1 focus:ring-[#3ABBF9]/30 text-sm"
                      />
                    </div>
                    {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
                  </div>

                  {/* EMAIL */}
                  <div>
                    <label className="text-sm text-gray-600 mb-1 block">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        name="email"
                        defaultValue={emp.email ?? ""}
                        onChange={() => clearError("email")}
                        className="w-full pl-10 py-2.5 border border-gray-200 rounded-xl
                        focus:outline-none focus:border-[#3ABBF9]
                        focus:ring-1 focus:ring-[#3ABBF9]/30 text-sm"
                      />
                    </div>
                    {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
                  </div>

                  {/* PHONE */}
                  <div>
                    <label className="text-sm text-gray-600 mb-1 block">Phone</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        name="phone"
                        defaultValue={emp.phone ?? ""}
                        onChange={() => clearError("phone")}
                        className="w-full pl-10 py-2.5 border border-gray-200 rounded-xl
                        focus:outline-none focus:border-[#3ABBF9]
                        focus:ring-1 focus:ring-[#3ABBF9]/30 text-sm"
                      />
                    </div>
                    {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
                  </div>

                  {/* DOB */}
                  <div>
                    <label className="text-sm text-gray-600 mb-1 block">DOB</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        name="dob"
                        type="date"
                        defaultValue={emp.dob?.slice(0, 10) ?? ""}
                        onChange={() => clearError("dob")}
                        className="w-full pl-10 py-2.5 border border-gray-200 rounded-xl
                        focus:outline-none focus:border-[#3ABBF9]
                        focus:ring-1 focus:ring-[#3ABBF9]/30 text-sm"
                      />
                    </div>
                    {errors.dob && <p className="text-red-500 text-xs">{errors.dob}</p>}
                  </div>

                  {/* JOINING */}
                  <div>
                    <label className="text-sm text-gray-600 mb-1 block">Joining Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        name="joiningDate"
                        type="date"
                        defaultValue={emp.joiningDate?.slice(0, 10) ?? ""}
                        onChange={() => clearError("joiningDate")}
                        className="w-full pl-10 py-2.5 border border-gray-200 rounded-xl
                        focus:outline-none focus:border-[#3ABBF9]
                        focus:ring-1 focus:ring-[#3ABBF9]/30 text-sm"
                      />
                    </div>
                    {errors.joiningDate && <p className="text-red-500 text-xs">{errors.joiningDate}</p>}
                  </div>

                  {/* ROLE */}
                  <div>
                    <label className="text-sm text-gray-600 mb-1 block">Role</label>
                    <select
                      name="role"
                      defaultValue={emp.role ?? ""}
                      className="w-full px-3 py-2.5 border border-gray-200 rounded-xl
                      focus:outline-none focus:border-[#3ABBF9]
                      focus:ring-1 focus:ring-[#3ABBF9]/30 text-sm"
                    >
                      <option>INTERN</option>
                      <option>FRONTEND DEVELOPER</option>
                      <option>BACKEND DEVELOPER</option>
                      <option>FULL-STACK DEVELOPER</option>
                    </select>
                  </div>

                </div>

                {/* BUTTONS */}
                <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6">

                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="border border-gray-200 px-5 py-2.5 rounded-xl
                    hover:bg-gray-100 active:scale-95 transition"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-[#3ABBF9] hover:bg-[#2da9e0] active:scale-95
                    disabled:opacity-60 disabled:cursor-not-allowed
                    text-white px-5 py-2.5 rounded-xl
                    transition-all duration-200
                    shadow-sm hover:shadow-md text-sm font-medium"
                  >
                    {loading ? "Updating..." : "Update Employee"}
                  </button>

                </div>

              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}