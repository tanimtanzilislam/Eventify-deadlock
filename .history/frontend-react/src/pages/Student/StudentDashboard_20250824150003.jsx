import React, { useState } from "react";
import CertificateButton from "../../components/CertificateButton"; // fixed import
import Sidebar from "../../components/Sidebar";
export default function StudentDashboard() {
  const [events, setEvents] = useState([
    { id: 1, title: "AI Workshop", date: "2025-09-01", status: "Registered" },
    { id: 2, title: "Hackathon", date: "2025-09-10", status: "Registered" },
  ]);

  const [activeTab, setActiveTab] = useState("myEvents");

  const handleUnregister = (id) => {
    setEvents(events.filter((event) => event.id !== id));
  };

  // Example studentId (replace with real authenticated user ID)
  const userId = 1;

  return (


    <div className="min-h-screen flex">
  {/* Sidebar */}
  <Sidebar />
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}







      
      <div className="w-64 bg-blue-800 text-white p-5">
        <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
        <ul className="space-y-4">
          <li
            className={`hover:text-gray-300 cursor-pointer ${
              activeTab === "myEvents" ? "font-bold" : ""
            }`}
            onClick={() => setActiveTab("myEvents")}
          >
            My Events
          </li>
          <li
            className={`hover:text-gray-300 cursor-pointer ${
              activeTab === "allEvents" ? "font-bold" : ""
            }`}
            onClick={() => setActiveTab("allEvents")}
          >
            All Events
          </li>
          <li
            className="hover:text-gray-300 cursor-pointer"
            onClick={() => alert("Logged out!")}
          >
            Logout
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        {activeTab === "myEvents" && (
          <>
            <h1 className="text-2xl font-bold mb-4">My Registered Events</h1>
            <table className="w-full border border-gray-300 bg-white">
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
                      {/* Certificate download button */}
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
            <h1 className="text-2xl font-bold mb-4">All Available Events</h1>
            <ul className="bg-white p-4 rounded shadow">
              <li className="border-b p-2">AI Workshop - 2025-09-01</li>
              <li className="border-b p-2">Hackathon - 2025-09-10</li>
              <li className="border-b p-2">Robotics Meetup - 2025-09-20</li>
              <li className="border-b p-2">Web Dev Seminar - 2025-09-25</li>
            </ul>
          </>
        )}

        {/* Optional Profile Section */}
        <div className="mt-8 bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold mb-2">My Profile</h2>
          <p>
            <strong>Name:</strong> Student Name
          </p>
          <p>
            <strong>Email:</strong> student@email.com
          </p>
        </div>
      </div>
    </div>
  );
}
