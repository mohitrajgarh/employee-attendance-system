"use client"
import { addEmployee } from "@/lib/actions/employee/add_employee";
import { useState } from "react";


export default function EmployeeFormModel() {
    const [open, setopen] = useState(false);
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    async function handleSubmit(formData: FormData) {
        const name = formData.get("name") as string;
        const email = formData.get("email") as string;
        const phone = formData.get("phone") as string;
        const dob = formData.get("dob") as string;
        const joiningDate = formData.get("joiningDate") as string;

        const newErros: { [key: string]: string } = {};

        if (!name || name.trim().length < 2) {
            newErros.name = "Name must be at least 2 characters";
            } else if (!/^[A-Za-z\s]+$/.test(name)) {
            newErros.name = "Name can only contain letters";
            }

        if (email && !/^\S+@\S+\.\S+$/.test(email)) {
            newErros.email = "Invalid email";
        }
        if (phone && !/^[0-9]{10}$/.test(phone)) {
            newErros.phone = "Phone must be 10 digits";
        }

        if (!dob) {
            newErros.dob = "DOB is required";
        }
        if (!joiningDate) {
            newErros.joiningDate = "Joining date is required";
        }

        if (Object.keys(newErros).length > 0) {
            setErrors(newErros)
            return;
        }

        setErrors({});
        await addEmployee(formData);
        setopen(false)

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

          <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-lg">

            <h2 className="text-lg font-semibold mb-4">
              ADD Employee
            </h2>

            <form action={handleSubmit} className="space-y-3">

              {/* NAME */}
              <div>
                <input name="name" placeholder="Enter Employee Name"
                  className="w-full p-2 border rounded-lg" />
                {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
              </div>

              {/* EMAIL */}
              <div>
                <input name="email" placeholder="Enter Email"
                  className="w-full p-2 border rounded-lg" />
                {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
              </div>

              {/* PHONE */}
              <div>
                <input name="phone" placeholder="Phone"
                  className="w-full p-2 border rounded-lg" />
                {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
              </div>

              {/* DOB */}
              <div>
                <input name="dob" type="date"
                  className="w-full p-2 border rounded-lg" />
                {errors.dob && <p className="text-red-500 text-xs">{errors.dob}</p>}
              </div>

              {/* JOINING */}
              <div>
                <input name="joiningDate" type="date"
                  className="w-full p-2 border rounded-lg" />
                {errors.joiningDate && <p className="text-red-500 text-xs">{errors.joiningDate}</p>}
              </div>

              {/* ROLE */}
              <select name="role" className="w-full p-2 border rounded-lg">
                <option>INTERN</option>
                <option>FRONTEND</option>
                <option>BACKEND</option>
                <option>FULLSTACK</option>
                <option>DESIGNER</option>
              </select>

              {/* ACTION */}
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setopen(false)}
                  className="px-4 py-2 border rounded-xl"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="bg-[#3ABBF9] text-white px-4 py-2 rounded-xl"
                >
                  Save
                </button>
              </div>

            </form>

          </div>
        </div>
      )}
    </>
  );
}
