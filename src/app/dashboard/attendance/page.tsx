import AttendanceList from "@/components/attendance/attendace_list";


export default function Page() {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-6 space-y-6">

      {/* HEADER */}
      <div className="justify-center">
        <h1 className="text-xl sm:text-2xl font-semibold text-[#383838]">
          Attendance
        </h1>
        <p className="text-sm text-gray-500">
          Manage employee attendance
        </p>
      </div>

      {/* LIST */}
      <AttendanceList />

    </div>
  );
}