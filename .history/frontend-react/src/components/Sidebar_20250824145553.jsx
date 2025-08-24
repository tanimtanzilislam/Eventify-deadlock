// src/components/Sidebar.jsx
import React from "react";

export default function Sidebar({ activeTab, setActiveTab }) {
  console.log("Active tab:", activeTab); // Debugging line

  return (
    <div className="w-64 bg-blue-800 text-white p-5 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>
      <ul>
        <li
          className={`cursor-pointer mb-4 ${activeTab === "overview" ? "font-bold" : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          Overview
        </li>
        <li
          className={`cursor-pointer mb-4 ${activeTab === "manageEvents" ? "font-bold" : ""}`}
          onClick={() => setActiveTab("manageEvents")}
        >
          Manage Events
        </li>
        <li
          className={`cursor-pointer mb-4 ${activeTab === "createEvent" ? "font-bold" : ""}`}
          onClick={() => setActiveTab("createEvent")}
        >
          Create Event
        </li>
        <li
          className={`cursor-pointer mb-4 ${activeTab === "downloadPdf" ? "font-bold" : ""}`}
          onClick={() => setActiveTab("downloadPdf")}
        >
          Download PDF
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
