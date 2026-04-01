"use client";

import { addEmployee } from "@/lib/actions/employee/add_employee";
import { useState } from "react";
import { User, Mail, Phone, Calendar } from "lucide-react";
import toast from "react-hot-toast";

 const roles = [
  "INTERN",
  "FRONTEND DEVELOPER",
  "BACKEND DEVELOPER",
  "FULL-STACK DEVELOPER",
  "UI/UX DESIGNER",
  "GRAPHIC DESIGNER",
  "MARKETING",
];

export default function EmployeeFormModel() {
  const [open, setopen] = useState(false);
  const [loading, setloading] = useState(false);
  const [selectedRole, setSelectedRole] = useState("INTERN");
  const [openDropdown, setOpenDropdown] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  async function handleSubmit(formData: FormData) {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const dob = formData.get("dob") as string;
    const joiningDate = formData.get("joiningDate") as string;

    const newErrors: { [key: string]: string } = {};

    if (!name || name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    } else if (!/^[A-Za-z\s]+$/.test(name)) {
      newErrors.name = "Only letters allowed";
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
      
    setloading(true)
    const res = await addEmployee(formData);
    setloading(false)

    if (!res.success) {
      toast.error(res.message);
      return;
    }

    toast.success("Employee added successfully");

    (document.querySelector("form")as HTMLFormElement)?.reset();
    setTimeout(() => {
        setopen(false);
    }, 3000)
   
  }

  return (
    <>
      <button
        onClick={() => setopen(true)}
        className="bg-[#3ABBF9] text-white px-4 py-2 rounded-xl"
      >
        + Add Employee
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">

          <div className="bg-[#F9FAFB] p-4 sm:p-6 rounded-2xl w-full max-w-2xl mx-4">

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">

              <h2 
             className="text-2xl font-semibold text-[#383838] mb-6 text-center">
                Employee Details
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
                    <div className="relative mt-1">
                      <User className="absolute left-3 top-3 text-gray-400" size={16} />
                      <input
                        name="name"
                        placeholder="Enter name"
                       className="w-full px-9 py-2 border border-gray-200 rounded-xl
                            focus:outline-none focus:border-[#3ABBF9]
                            focus:ring-1 focus:ring-[#3ABBF9]/30
                            transition"
                      />
                    </div>
                    {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
                  </div>

                  {/* EMAIL */}
                  <div>
                    <label className="text-sm text-gray-600 mb-1 block">Email</label>
                    <div className="relative mt-1">
                      <Mail className="absolute left-3 top-3 text-gray-400" size={16} />
                      <input
                        name="email"
                        placeholder="Enter email"
                        className="w-full px-9 py-2 border border-gray-200 rounded-xl
                            focus:outline-none focus:border-[#3ABBF9]
                            focus:ring-1 focus:ring-[#3ABBF9]/30
                            transition"
                      />
                    </div>
                    {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
                  </div>

                  {/* PHONE */}
                  <div>
                    <label className="text-sm text-gray-600 mb-1 block">Phone</label>
                    <div className="relative mt-1">
                      <Phone className="absolute left-3 top-3 text-gray-400" size={16} />
                      <input
                        name="phone"
                        placeholder="Enter phone"
                        className="w-full px-9 py-2 border border-gray-200 rounded-xl
                            focus:outline-none focus:border-[#3ABBF9]
                            focus:ring-1 focus:ring-[#3ABBF9]/30
                            transition"
                      />
                    </div>
                    {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
                  </div>

                  {/* DOB */}
                  <div>
                    <label className="text-sm text-gray-600 mb-1 block">DOB</label>
                    <div className="relative mt-1">
                      <Calendar className="absolute left-3 top-3 text-gray-400" size={16} />
                      <input
                        name="dob"
                        type="date"
                        className="w-full px-9 py-2 border border-gray-200 rounded-xl
                            focus:outline-none focus:border-[#3ABBF9]
                            focus:ring-1 focus:ring-[#3ABBF9]/30
                            transition"
                          />
                    </div>
                    {errors.dob && <p className="text-red-500 text-xs">{errors.dob}</p>}
                  </div>

                  {/* JOINING */}
                  <div>
                    <label className="text-sm text-gray-600 mb-1 block">Joining Date</label>
                    <div className="relative mt-1">
                      <Calendar className="absolute left-3 top-3 text-gray-400" size={16} />
                      <input
                        name="joiningDate"
                        type="date"
                         className="w-full px-9 py-2 border border-gray-200 rounded-xl
                            focus:outline-none focus:border-[#3ABBF9]
                            focus:ring-1 focus:ring-[#3ABBF9]/30
                            transition"
                         />
                    </div>
                    {errors.joiningDate && <p className="text-red-500 text-xs">{errors.joiningDate}</p>}
                  </div>

                  {/* ROLE */}
                 <div>
                  <label className="text-sm text-gray-600 mb-1 block">Role</label>

                  <div className="relative">

                    {/* SELECT BOX */}
                    <div
                      onClick={() => setOpenDropdown(!openDropdown)}
                      className="w-full px-3 py-2.5 border border-gray-200 rounded-xl
                      bg-white cursor-pointer text-sm
                      flex justify-between items-center
                      focus-within:ring-1 focus-within:ring-[#3ABBF9]/30"
                    >
                      {selectedRole}
                      <span className="text-gray-400">⌄</span>
                    </div>

                    {/* DROPDOWN LIST */}
                    {openDropdown && (
                      <div className="absolute z-50 mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-md">

                        {roles.map((role) => (
                          <div
                            key={role}
                            onClick={() => {
                              setSelectedRole(role);
                              setOpenDropdown(false);
                            }}
                            className="px-3 py-2 text-sm cursor-pointer
                            hover:bg-[#3ABBF9]/10 transition"
                          >
                            {role}
                          </div>
                        ))}

                      </div>
                    )}

                  </div>

                 {/* hidden input for form */}
                  <input type="hidden" name="role" value={selectedRole} />
                </div>


              </div>

                {/* BUTTONS */}
                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setopen(false)}
                    className="border border-gray-200 px-5 py-2.5 rounded-xl
                            hover:bg-gray-100 active:scale-95
                            transition-all duration-200 text-sm"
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
                    shadow-sm hover:shadow-md
                    text-sm font-medium
                    focus:outline-none focus:ring-2 focus:ring-[#3ABBF9]/40"
                    >
                    {loading ? "Saving..." : "Save Employee"}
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