// src/pages/Admin/EventForm.jsx
import React, { useState, useEffect } from "react";

export default function EventForm({ onSave, eventToEdit }) {
  const [title, setTitle] = useState(eventToEdit?.title || "");
  const [date, setDate] = useState(eventToEdit?.date || "");

  useEffect(() => {
    if(eventToEdit) {
      setTitle(eventToEdit.title);
      setDate(eventToEdit.date);
    }
  }, [eventToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ id: eventToEdit?.id || Date.now(), title, date });
    setTitle(""); setDate("");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow max-w-md">
      <h2 className="text-xl font-bold mb-4">{eventToEdit ? "Edit Event" : "Create Event"}</h2>
      <div className="mb-4">
        <label className="block mb-1">Title:</label>
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <div className="mb-4">
        <label className="block mb-1">Date:</label>
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
      </div>
      <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        {eventToEdit ? "Update Event" : "Create Event"}
      </button>
    </form>
  );
}
