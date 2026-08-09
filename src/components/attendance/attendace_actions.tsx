"use client";

import { useState } from "react";

interface Props {
  onSearch: (value: string) => void;
}

export default function AttendanceSearch({ onSearch }: Props) {
  const [value, setValue] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setValue(val);
    onSearch(val);
  }

  return (
    <div className="w-full sm:max-w-sm">

      <input
        value={value}
        onChange={handleChange}
        placeholder="Search by name or ID..."
        className="w-full px-4 py-2.5 rounded-xl 
        border border-gray-200 
        focus:outline-none focus:ring-1 focus:ring-[#3ABBF9]/30 
        focus:border-[#3ABBF9]
        text-sm transition"
      />

    </div>
  );
}