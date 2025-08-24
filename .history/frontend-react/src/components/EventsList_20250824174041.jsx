import React from "react";
import { useNavigate } from "react-router-dom";
import "./EventsList.css";

const events = [
  { id: 1, title: "Tech Talk", date: "2025-09-01", description: "Detailed info about Tech Talk..." },
  { id: 2, title: "Music Night", date: "2025-09-05", description: "Detailed info about Music Night..." },
  { id: 3, title: "Art Workshop", date: "2025-09-10", description: "Detailed info about Art Workshop..." },
  { id: 4, title: "Coding Bootcamp", date: "2025-09-15", description: "Detailed info about Coding Bootcamp..." },
  { id: 5, title: "Photography Contest", date: "2025-09-20", description: "Detailed info about Photography Contest..." },
];

export default function EventsList() {
  const navigate = useNavigate();

  return (
    <div className="events-container">
      {events.map((event) => (
        <div 
          key={event.id} 
          className="event-card" 
          onClick={() => navigate(`/event/${event.id}`)}
          style={{ cursor: "pointer" }}
        >
          <h3>{event.title}</h3>
          <p>{event.date}</p>
          <button>View Details</button>
        </div>
      ))}
    </div>
  );
}
