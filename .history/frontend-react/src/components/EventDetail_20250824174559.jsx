import React from "react";
import { useParams, useNavigate } from "react-router-dom";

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

  if (!event) return <p className="p-8 text-red-500 font-bold">Event not found!</p>;

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <button
        className="mb-6 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition"
        onClick={() => navigate(-1)}
      >
        ← Back to Events
      </button>
      <div className="bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-3xl font-bold mb-4">{event.title}</h1>
        <p className="text-gray-600 mb-4"><strong>Date:</strong> {event.date}</p>
        <p className="text-gray-700">{event.description}</p>
        <div className="mt-6 flex gap-4">
          <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition">
            Register
          </button>
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
            View Certificate
          </button>
        </div>
      </div>
    </div>
  );
}
