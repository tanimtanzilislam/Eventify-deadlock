// src/pages/student/StudentDashboard.jsx
import React, { useState } from "react";
import CertificateButton from "../../components/CertificateButton"; 
import Sidebar from "../../components/Sidebar"; // Or StudentSidebar if you created that
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

export default function StudentDashboard() {
  const [events, setEvents] = useState([
    { id: 1, title: "AI Workshop", date: "2025-09-01", status: "Registered" },
    { id: 2, title: "Hackathon", date: "2025-09-10", status: "Registered" },
  ]);

  const [activeTab, setActiveTab] = useState("overview");

  const handleUnregister = (id) => {
    setEvents(events.filter((event) => event.id !== id));
  };

  // Example studentId (replace with real authenticated user ID)
  const userId = 1;

  // Dummy chart data
  const chartData = [
    { name: "Registered", value: events.length },
    { name: "Available", value: 4 },
  ];
  const COLORS = ["#4CAF50", "#FF9800"];

  return (
    <div className="flex min-h-screen bg-gradient-to-r from-green-100 to-blue-100">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content */}
      <div className="flex-1 p-8">
        {/* === Dashboard Overview === */}
        {activeTab === "overview" && (
          <div>
            <h1 className="text-3xl font-bold mb-6">Welcome, Student 👋</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white shadow-lg p-6 rounded-lg text-center">
                <h2 className="text-xl font-semibold">Registered Events</h2>
                <p className="text-3xl font-bold text-green-600">{events.length}</p>
              </div>
              <div className="bg-white shadow-lg p-6 rounded-lg text-center">
                <h2 className="text-xl font-semibold">Certificates</h2>
                <p className="text-3xl font-bold text-blue-600">2</p>
              </div>
              <div className="bg-white shadow-lg p-6 rounded-lg text-center">
                <h2 className="text-xl font-semibold">Upcoming</h2>
                <p className="text-3xl font-bold text-purple-600">3</p>
              </div>
            </div>

            {/* Chart */}
            <div className="bg-white shadow-lg rounded-lg p-6 mb-8">
              <h2 className="text-xl font-semibold mb-4">Event Participation</h2>
              <div className="h-64">
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={chartData}
                      dataKey="value"
                      outerRadius={100}
                      fill="#8884d8"
                      label
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="bg-white shadow-lg rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Upcoming Events</h2>
              <ul className="divide-y">
                <li className="py-2">Robotics Meetup - 2025-09-20</li>
                <li className="py-2">Web Dev Seminar - 2025-09-25</li>
              </ul>
            </div>
          </div>
        )}

        {/* === My Events === */}
        {activeTab === "myEvents" && (
          <>
            <h1 className="text-2xl font-bold mb-4">My Registered Events</h1>
            <table className="w-full border border-gray-300 bg-white shadow rounded-lg">
              <thead>
                <tr className="bg-gray-200 text-left">
                  <th className="p-2 border">Title</th>
                  <th className="p-2 border">Date</th>
                  <th className="p-2 border">Status</th>
                  <th className="p-2 border">Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => (
                  <tr key={event.id}>
                    <td className="p-2 border">{event.title}</td>
                    <td className="p-2 border">{event.date}</td>
                    <td className="p-2 border">{event.status}</td>
                    <td className="p-2 border flex gap-2">
                      <button
                        onClick={() => handleUnregister(event.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      >
                        Unregister
                      </button>
                      <CertificateButton eventId={event.id} userId={userId} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {/* === All Events === */}
        {activeTab === "allEvents" && (
          <>
            <h1 className="text-2xl font-bold mb-4">All Available Events</h1>
            <ul className="bg-white p-4 rounded shadow divide-y">
              <li className="p-2">AI Workshop - 2025-09-01</li>
              <li className="p-2">Hackathon - 2025-09-10</li>
              <li className="p-2">Robotics Meetup - 2025-09-20</li>
              <li className="p-2">Web Dev Seminar - 2025-09-25</li>
            </ul>
          </>
        )}
        
        
                {/* === Profile Section === */}
        {activeTab === "profile" && (
          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-2">My Profile</h2>
            <p>
              <strong>Name:</strong> Student Name
            </p>
            <p>
              <strong>Email:</strong> student@email.com
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
