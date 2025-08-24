import React from "react";
import "./EventsList.css";

const events = [
  { id: 1, title: "Tech Talk", date: "2025-09-01" },
  { id: 2, title: "Music Night", date: "2025-09-05" },
  { id: 3, title: "Art Workshop", date: "2025-09-10" },
  { id: 4, title: "Coding Bootcamp", date: "2025-09-15" },
  { id: 5, title: "Photography Contest", date: "2025-09-20" },
];

export default function EventsList() {
  return (
    <div className="events-container">
      {events.map((event) => (
        <div key={event.id} className="event-card">
          <h3>{event.title}</h3>
          <p>{event.date}</p>
          <button>View Details</button>
        </div>
      ))}
    </div>
  );
}
