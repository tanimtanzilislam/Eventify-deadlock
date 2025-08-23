// src/pages/Admin/EventAttendees.jsx
import React from "react";

export default function EventAttendees({ attendees }) {
  return (
    <div className="bg-white p-6 rounded shadow max-w-lg">
      <h2 className="text-xl font-bold mb-4">Attendees</h2>
      {attendees.length === 0 ? (
        <p>No attendees yet.</p>
      ) : (
        <ul>
          {attendees.map(a => (
            <li key={a.id} className="border-b p-2">{a.name} - {a.email}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
