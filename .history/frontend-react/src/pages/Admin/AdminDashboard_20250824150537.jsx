// src/Admin/AdminDashboard.jsx
import React, { useState } from "react";
import EventForm from "./EventForm";
import EventAttendees from "./EventAttendees";
import Sidebar from "../../components/SidebarAdmin";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="w-1/4 bg-gray-200 p-6">
        <ul>
          <li
            className={`cursor-pointer mb-4 ${activeTab === "dashboard" ? "font-bold" : ""}`}
            onClick={() => setActiveTab("dashboard")}
          >
            Dashboard
          </li>
          <li
            className={`cursor-pointer mb-4 ${activeTab === "createEvent" ? "font-bold" : ""}`}
            onClick={() => setActiveTab("createEvent")}
          >
            Create Event
          </li>
          <li
            className={`cursor-pointer mb-4 ${activeTab === "attendees" ? "font-bold" : ""}`}
            onClick={() => setActiveTab("attendees")}
          >
            View Attendees
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        {activeTab === "dashboard" && <h2>Welcome to Admin Dashboard</h2>}
        {activeTab === "createEvent" && <EventForm />}
        {activeTab === "attendees" && <EventAttendees />}
      </div>
    </div>
  );
}
