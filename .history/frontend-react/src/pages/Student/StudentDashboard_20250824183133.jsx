// src/pages/student/StudentDashboard.jsx
import React, { useState } from "react";
import CertificateButton from "../../components/CertificateButton"; 
import Sidebar from "../../components/Sidebar";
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

  const userId = 1;

  const chartData = [
    { name: "Registered", value: events.length },
    { name: "Available", value: 4 },
  ];
  const COLORS = ["#3B82F6", "#EC4899"]; // blue & pink

  return (
    <div className="flex min-h-screen bg-gradient-to-r from-blue-50 to-pink-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 p-8">
        {activeTab === "overview" && (
          <div>
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Welcome, Student 👋</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-blue-100 text-blue-700 shadow-lg p-6 rounded-lg text-center">
                <h2 className="text-xl font-semibold">Registered Events</h2>
                <p className="text-3xl font-bold">{events.length}</p>
              </div>
              <div className="bg-pink-100 text-pink-700 shadow-lg p-6 rounded-lg text-center">
                <h2 className="text-xl font-semibold">Certificates</h2>
                <p className="text-3xl font-bold">2</p>
              </div>
              <div className="bg-blue-50 text-pink-600 shadow-lg p-6 rounded-lg text-center">
                <h2 className="text-xl font-semibold">Upcoming</h2>
                <p className="text-3xl font-bold">3</p>
              </div>
            </div>

            <div className="bg-white shadow-lg rounded-lg p-6 mb-8">
              <h2 className="text-xl font-semibold mb-4 text-gray-700">Event Participation</h2>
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

            <div className="bg-white shadow-lg rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-700">Upcoming Events</h2>
              <ul className="divide-y">
                <li className="py-2 text-gray-800">Robotics Meetup - 2025-09-20</li>
                <li className="py-2 text-gray-800">Web Dev Seminar - 2025-09-25</li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === "myEvents" && (
          <>
            <h1 className="text-2xl font-bold mb-4 text-gray-800">My Registered Events</h1>
            <table className="w-full border border-gray-300 bg-white shadow rounded-lg">
              <thead>
                <tr className="bg-blue-100 text-left">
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
                        className="bg-pink-500 text-white px-3 py-1 rounded hover:bg-pink-600 transition"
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

        {activeTab === "allEvents" && (
          <>
            <h1 className="text-2xl font-bold mb-4 text-gray-800">All Available Events</h1>
            <ul className="bg-white p-4 rounded shadow divide-y">
              <li className="p-2 text-gray-800">AI Workshop - 2025-09-01</li>
              <li className="p-2 text-gray-800">Hackathon - 2025-09-10</li>
              <li className="p-2 text-gray-800">Robotics Meetup - 2025-09-20</li>
              <li className="p-2 text-gray-800">Web Dev Seminar - 2025-09-25</li>
            </ul>
          </>
        )}

        {activeTab === "profile" && (
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
            <div className="flex items-center space-x-6 mb-6">
              <img
                src="https://i.pravatar.cc/100?img=5"
                alt="Profile"
                className="w-24 h-24 rounded-full border-2 border-pink-400"
              />
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Student Name</h2>
                <p className="text-gray-500">student@email.com</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-100 text-blue-700 rounded-lg p-4 text-center shadow hover:shadow-md transition">
                <h3 className="font-semibold">Registered Events</h3>
                <p className="text-xl font-bold">{events.length}</p>
              </div>
              <div className="bg-pink-100 text-pink-700 rounded-lg p-4 text-center shadow hover:shadow-md transition">
                <h3 className="font-semibold">Certificates</h3>
                <p className="text-xl font-bold">2</p>
              </div>
              <div className="bg-blue-50 text-pink-600 rounded-lg p-4 text-center shadow hover:shadow-md transition">
                <h3 className="font-semibold">Upcoming</h3>
                <p className="text-xl font-bold">3</p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">About Me</h3>
              <p className="text-gray-600">
                Enthusiastic student participating in tech workshops and hackathons. Loves learning new skills and collaborating with peers.
              </p>
            </div>

            <div className="flex gap-4">
              <button className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
                Edit Profile
              </button>
              <button className="flex-1 bg-pink-200 text-pink-800 py-2 rounded-lg hover:bg-pink-300 transition">
                Change Password
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
