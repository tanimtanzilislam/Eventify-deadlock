// src/components/StudentSidebar.jsx
import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ import useNavigate

export default function StudentSidebar({ activeTab, setActiveTab }) {
  const navigate = useNavigate(); // ✅ hook initialize

  const handleLogout = () => {
    // এখানে চাইলে localStorage/sessionStorage cleanup করতে পারো
    // localStorage.removeItem("authToken"); etc.
    navigate("/"); // ✅ homepage e redirect
  };

  return (
    <div className="w-64 bg-green-700 text-white p-5 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">Student Dashboard</h2>
      <ul>
        <li
          className={`cursor-pointer mb-4 ${activeTab === "overview" ? "font-bold" : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          Dashboard
        </li>
        <li
          className={`cursor-pointer mb-4 ${activeTab === "myEvents" ? "font-bold" : ""}`}
          onClick={() => setActiveTab("myEvents")}
        >
          My Events
        </li>
        <li
          className={`cursor-pointer mb-4 ${activeTab === "allEvents" ? "font-bold" : ""}`}
          onClick={() => setActiveTab("allEvents")}
        >
          All Events
        </li>
        <li
          className={`cursor-pointer mb-4 ${activeTab === "profile" ? "font-bold" : ""}`}
          onClick={() => setActiveTab("profile")}
        >
          Profile
        </li>
        <li
          className="cursor-pointer mt-10 hover:text-gray-300 transition"
          onClick={handleLogout} // ✅ use handleLogout
        >
          Logout
        </li>
      </ul>
    </div>
  );
}
