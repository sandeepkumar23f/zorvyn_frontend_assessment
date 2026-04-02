"use client"
import { useState } from "react";

export default function Sidebar() {
  const [role, setRole] = useState("Admin");

  return (
    <div className="h-screen w-full md:w-1/6 bg-gray-900 text-white font-sans flex flex-col p-6">
      <div className="flex items-center gap-3">
        <img src="image1.png" alt="logo" className="h-10 w-10" />
        <div>
          <p className="font-bold text-2xl">Finio</p>
          <p className="font-light text-sm">Finance Tracker</p>
        </div>
      </div>

      <div className="my-6 border-t border-gray-700"></div>

      <div>
        <p className="text-gray-400 text-xs mb-4">MENU</p>
        <nav className="flex flex-col gap-6 text-lg ml-2">
          <div className="flex items-center gap-3 cursor-pointer hover:text-gray-300">
            <img src="image2.png" alt="dashboard" className="h-5 w-5" />
            <span>Dashboard</span>
          </div>
          <div className="flex items-center gap-3 cursor-pointer hover:text-gray-300">
            <img src="image3.png" alt="transactions" className="h-5 w-5" />
            <span>Transactions</span>
          </div>
          <div className="flex items-center gap-3 cursor-pointer hover:text-gray-300">
            <img src="image4.png" alt="insights" className="h-5 w-5" />
            <span>Insights</span>
          </div>
        </nav>
      </div>

      <div className="mt-auto">
        <p className="text-gray-400 text-xs mb-2">CURRENT ROLE</p>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="bg-gray-800 rounded-md p-2 w-full text-sm cursor-pointer focus:outline-none"
        >
          <option value="Admin"> Admin</option>
          <option value="User">👤 User</option>
        </select>
        <p className="text-xs text-gray-400 mt-2">
          ● {role} — {role === "Admin" ? "Full access" : "View"}
        </p>
      </div>
    </div>
  );
}
