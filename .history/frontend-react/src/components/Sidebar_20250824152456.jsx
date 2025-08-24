// src/components/StudentSidebar.jsx
import React from "react";

export default function StudentSidebar({ activeTab, setActiveTab }) {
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
          className="cursor-pointer mt-10"
          onClick={() => alert("Logged out!")}
        >
          Logout
        </li>
      </ul>
    </div>
  );
}
