// src/components/StudentSidebar.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function StudentSidebar({ activeTab, setActiveTab }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    // localStorage/sessionStorage cleanup if needed
    navigate("/"); // redirect to homepage
  };

  const tabs = [
    { name: "Dashboard", key: "overview" },
    { name: "My Events", key: "myEvents" },
    { name: "All Events", key: "allEvents" },
    { name: "Profile", key: "profile" },
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-blue-600 to-pink-500 text-white p-6 min-h-screen shadow-lg">
      <h2 className="text-2xl font-bold mb-8 text-center tracking-wide">
        Student Dashboard
      </h2>
      <ul className="space-y-4">
        {tabs.map((tab) => (
          <li
            key={tab.key}
            className={`cursor-pointer p-3 rounded-lg transition-all 
              ${
                activeTab === tab.key
                  ? "bg-white text-pink-500 font-bold shadow-md"
                  : "hover:bg-white hover:text-blue-600"
              }`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.name}
          </li>
        ))}

        <li
          className="cursor-pointer mt-10 p-3 rounded-lg hover:bg-white hover:text-pink-500 transition-all text-center font-semibold"
          onClick={handleLogout}
        >
          Logout
        </li>
      </ul>
    </div>
  );
}
