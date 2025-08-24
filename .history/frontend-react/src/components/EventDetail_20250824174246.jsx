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

  if (!event) return <p>Event not found!</p>;

  return (
    <div style={{ padding: "20px" }}>
      <button 
        onClick={() => navigate(-1)} 
        style={{ marginBottom: "20px" }}
      >
        ← Back
      </button>
      <h1>{event.title}</h1>
      <p><strong>Date:</strong> {event.date}</p>
      <p>{event.description}</p>
    </div>
  );
}
