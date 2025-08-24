// src/pages/Admin/AdminDashboard.jsx
import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";
import EventForm from "./EventForm";
import EventAttendees from "./EventAttendees";


export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  // Dummy data
  const students = [
    { id: 1, name: "John Doe", email: "john@example.com" },
    { id: 2, name: "Jane Smith", email: "jane@example.com" },
  ];

  const events = [
    { id: 1, title: "AI Workshop", date: "2025-09-01" },
    { id: 2, title: "Hackathon", date: "2025-09-10" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-blue-800 text-white p-5">
        <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>
        <ul>
          <li
            className={`cursor-pointer mb-4 ${activeTab === "overview" ? "font-bold" : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            Overview
          </li>
          <li
            className={`cursor-pointer mb-4 ${activeTab === "students" ? "font-bold" : ""}`}
            onClick={() => setActiveTab("students")}
          >
            Manage Students
          </li>
<li
  className={`cursor-pointer mb-4 ${activeTab === "createEvent" ? "font-bold" : ""}`}
  onClick={() => setActiveTab("./EventForm")}
>
  Create Event
</li>


<li
  className={`cursor-pointer mb-4 ${activeTab === "attendees" ? "font-bold" : ""}`}
  onClick={() => setActiveTab("attendees")}
>
  View Attendees
</li>




          <li
            className={`cursor-pointer mb-4 ${activeTab === "events" ? "font-bold" : ""}`}
            onClick={() => setActiveTab("events")}
          >
            Manage Events
          </li>
          <li
            className="cursor-pointer mt-10"
            onClick={() => alert("Logged out!")}
          >
            Logout
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        {activeTab === "overview" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">Overview</h1>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded shadow">
                <h2 className="font-bold">Total Students</h2>
                <p className="text-2xl">{students.length}</p>
              </div>
              <div className="bg-white p-4 rounded shadow">
                <h2 className="font-bold">Total Events</h2>
                <p className="text-2xl">{events.length}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "students" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">Manage Students</h1>
            <table className="w-full border border-gray-300 bg-white">
              <thead>
                <tr className="bg-gray-200 text-left">
                  <th className="p-2 border">ID</th>
                  <th className="p-2 border">Name</th>
                  <th className="p-2 border">Email</th>
                  <th className="p-2 border">Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => (
                  <tr key={student.id}>
                    <td className="p-2 border">{student.id}</td>
                    <td className="p-2 border">{student.name}</td>
                    <td className="p-2 border">{student.email}</td>
                    <td className="p-2 border">
                      <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "events" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">Manage Events</h1>
            <table className="w-full border border-gray-300 bg-white">
              <thead>
                <tr className="bg-gray-200 text-left">
                  <th className="p-2 border">ID</th>
                  <th className="p-2 border">Title</th>
                  <th className="p-2 border">Date</th>
                  <th className="p-2 border">Action</th>
                </tr>
              </thead>
              <tbody>
                {events.map(event => (
                  <tr key={event.id}>
                    <td className="p-2 border">{event.id}</td>
                    <td className="p-2 border">{event.title}</td>
                    <td className="p-2 border">{event.date}</td>
                    <td className="p-2 border">
                      <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
