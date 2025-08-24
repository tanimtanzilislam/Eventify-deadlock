import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const events = [
  { id: 1, title: "Tech Talk", date: "2025-09-01", description: "Detailed info about Tech Talk..." },
  { id: 2, title: "Music Night", date: "2025-09-05", description: "Detailed info about Music Night..." },
  { id: 3, title: "Art Workshop", date: "2025-09-10", description: "Detailed info about Art Workshop..." },
  { id: 4, title: "Coding Bootcamp", date: "2025-09-15", description: "Detailed info about Coding Bootcamp..." },
  { id: 5, title: "Photography Contest", date: "2025-09-20", description: "Detailed info about Photography Contest..." },
];

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = events.find((e) => e.id === parseInt(id));

  if (!event) return <p className="p-8 text-red-500 font-bold text-center">Event not found!</p>;

  // Dummy participation chart data
  const chartData = [
    { name: "Registered", value: 30 },
    { name: "Available", value: 70 },
  ];
  const COLORS = ["#4CAF50", "#FF9800"];

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-100 via-pink-100 to-yellow-100 p-6">
      <button
        className="mb-6 px-4 py-2 bg-white text-gray-800 font-semibold rounded shadow hover:bg-gray-200 transition"
        onClick={() => navigate(-1)}
      >
        ← Back to Events
      </button>

      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <h1 className="text-4xl font-bold text-purple-700">{event.title}</h1>
        <p className="text-gray-600 text-lg"><strong>Date:</strong> {event.date}</p>
        <p className="text-gray-700 text-lg leading-relaxed">{event.description}</p>

        {/* Participation Chart */}
        <div className="bg-gray-50 rounded-lg p-6 shadow-inner">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Event Participation</h2>
          <div className="w-full h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  outerRadius={100}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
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

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mt-6">
          <button className="flex-1 bg-green-500 text-white px-6 py-3 rounded-xl font-semibold shadow hover:bg-green-600 transition">
            Register
          </button>
          <button className="flex-1 bg-blue-500 text-white px-6 py-3 rounded-xl font-semibold shadow hover:bg-blue-600 transition">
            View Certificate
          </button>
        </div>
      </div>
    </div>
  );
}
