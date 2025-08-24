// src/pages/Admin/AdminDashboard.jsx
import React, { useState } from "react";
import Particles from "react-tsparticles";
import "react-datepicker/dist/react-datepicker.css";
import { BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, LineChart, Line, CartesianGrid, Legend } from "recharts";
import { ResponsiveContainer } from "recharts"; 

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  // Dummy data
  const [students, setStudents] = useState([
    { id: 1, name: "Sanaf Salehin", dept: "CSE", eventId: "E101", email: "sanaf@aust.edu" },
    { id: 2, name: "Nabila Khan", dept: "EEE", eventId: "E205", email: "nabila@aust.edu" },
    { id: 3, name: "Rahim Uddin", dept: "ME", eventId: "E301", email: "rahim@aust.edu" },
    { id: 4, name: "Tanvir Hasan", dept: "CE", eventId: "E112", email: "tanvir@aust.edu" },
    { id: 5, name: "Mehnaz Rahman", dept: "BBA", eventId: "E150", email: "mehnaz@aust.edu" },
    { id: 6, name: "Shahriar Kabir", dept: "IPE", eventId: "E210", email: "shahriar@aust.edu" },
    { id: 7, name: "Farhana Akter", dept: "ARCH", eventId: "E180", email: "farhana@aust.edu" },
    { id: 8, name: "Arif Hossain", dept: "CSE", eventId: "E108", email: "arif@aust.edu" },
    { id: 9, name: "Moumita Sultana", dept: "Textile", eventId: "E220", email: "moumita@aust.edu" },
    { id: 10, name: "Rafiul Islam", dept: "Pharmacy", eventId: "E199", email: "rafiul@aust.edu" },
  ]);

  const [events, setEvents] = useState([
    { id: 1, title: "Tech Fest", description: "Annual tech exhibition", date: "2025-09-01", time: "10:00 AM", location: "Auditorium", clubName: "Tech Club", category: "Technology", image: null },
    { id: 2, title: "Cultural Night", description: "Music and dance performances", date: "2025-09-05", time: "6:00 PM", location: "Main Hall", clubName: "Cultural Club", category: "Culture", image: null },
    { id: 3, title: "Hackathon", description: "24-hour coding challenge", date: "2025-09-10", time: "9:00 AM", location: "Lab 1", clubName: "Coding Club", category: "Competition", image: null },
    { id: 4, title: "Art Exhibition", description: "Student art showcase", date: "2025-09-12", time: "11:00 AM", location: "Art Gallery", clubName: "Arts Club", category: "Arts", image: null },
    { id: 5, title: "Science Fair", description: "Projects and experiments", date: "2025-09-15", time: "10:30 AM", location: "Science Block", clubName: "Science Club", category: "Science", image: null },
    { id: 6, title: "Sports Day", description: "Inter-college sports event", date: "2025-09-20", time: "8:00 AM", location: "Sports Ground", clubName: "Sports Club", category: "Sports", image: null },
    { id: 7, title: "Drama Night", description: "Stage play performances", date: "2025-09-22", time: "7:00 PM", location: "Auditorium", clubName: "Drama Club", category: "Drama", image: null },
    { id: 8, title: "Debate Competition", description: "Debate on current issues", date: "2025-09-25", time: "2:00 PM", location: "Conference Room", clubName: "Debate Club", category: "Debate", image: null },
    { id: 9, title: "Food Fest", description: "Stalls and food trucks", date: "2025-09-28", time: "12:00 PM", location: "Cafeteria", clubName: "Foodies Club", category: "Food", image: null },
    { id: 10, title: "Photography Contest", description: "Theme-based photo contest", date: "2025-09-30", time: "3:00 PM", location: "Open Ground", clubName: "Photography Club", category: "Photography", image: null },
  ]);

  const [formData, setFormData] = useState({ title: "", description: "", date: "", time: "", location: "", clubName: "", category: "", image: null });
  const [editingEventId, setEditingEventId] = useState(null);

  const clubs = [
    "Aust Debating Club", "Aust Innovation and Design Club", "Aust Programming and Informatics Club",
    "Cultural Club", "Robotics Club", "Aust Sports Club", "Research and Publication Club",
    "Aust Environmental Club", "Aust Photography Club", "Aust Peace Club", "Aust Blood Donation Club",
  ];

  const admins = [
    { name: "Alice Khan", email: "alice@aust.edu", club: "Aust Debating Club" },
    { name: "Bob Rahman", email: "bob@aust.edu", club: "Aust Innovation and Design Club" },
    { name: "Charlie Das", email: "charlie@aust.edu", club: "Aust Programming and Informatics Club" },
    { name: "Diana Sultana", email: "diana@aust.edu", club: "Cultural Club" },
    { name: "Ehsan Hossain", email: "ehsan@aust.edu", club: "Robotics Club" },
    { name: "Farah Ahmed", email: "farah@aust.edu", club: "Aust Sports Club" },
    { name: "Gazi Karim", email: "gazi@aust.edu", club: "Research and Publication Club" },
    { name: "Hina Chowdhury", email: "hina@aust.edu", club: "Aust Environmental Club" },
    { name: "Irfan Rahman", email: "irfan@aust.edu", club: "Aust Photography Club" },
    { name: "Jannatul Mawa", email: "jannatul@aust.edu", club: "Aust Peace Club" },
    { name: "Kamal Uddin", email: "kamal@aust.edu", club: "Aust Blood Donation Club" },
  ];

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({ ...formData, [name]: files ? files[0] : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingEventId) {
      setEvents(events.map((event) => event.id === editingEventId ? { ...event, ...formData } : event));
      setEditingEventId(null);
      alert("Event updated successfully!");
    } else {
      const newEvent = { id: events.length + 1, ...formData };
      setEvents([...events, newEvent]);
      alert("Event created successfully!");
    }
    setFormData({ title: "", description: "", date: "", time: "", location: "", clubName: "", category: "", image: null });
  };

  const handleEdit = (event) => {
    setFormData({ ...event });
    setEditingEventId(event.id);
    setActiveTab("createEvent");
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      setEvents(events.filter((event) => event.id !== id));
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* Particles Background */}
      <Particles
        className="absolute top-0 left-0 w-full h-full"
        options={{
          fpsLimit: 60,
          particles: {
            number: { value: 50 },
            size: { value: 3 },
            move: { enable: true, speed: 2 },
            links: { enable: true, distance: 100, color: "#fff" },
            color: { value: "#fff" },
          },
          detectRetina: true,
        }}
      />

      {/* Main Dashboard */}
      <div className="relative z-10 flex min-h-screen bg-gradient-to-r from-blue-900 via-pink-800 to-purple-900 animate-gradientBG text-white">
        {/* Sidebar */}
        <div className="w-64 bg-blue-800/10 backdrop-blur-md p-5">
          <h2 className="text-2xl font-bold mb-6">Eventify</h2>
          <ul>
            {["overview", "students", "events", "createEvent", "clubs", "admins"].map((tab) => (
              <li
                key={tab}
                className={`cursor-pointer mb-4 ${activeTab === tab ? "font-bold" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === "overview" ? "Dashboard" :
                  tab === "students" ? "Manage Students" :
                    tab === "events" ? "Manage Events" :
                      tab === "createEvent" ? "Create Event" :
                        tab === "clubs" ? "Clubs" : "Admins"}
              </li>
            ))}
            <li className="cursor-pointer mt-10" onClick={() => alert("Logged out!")}>Logout</li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          {/* Top Bar */}
<div className="flex justify-between items-center mb-6">
  {/* Search Bar */}
  <div className="flex items-center bg-white/20 backdrop-blur-md rounded-full px-3 py-1 w-full max-w-md">
    <input
      type="text"
      placeholder="Search..."
      className="bg-transparent text-white placeholder-white/70 w-full px-2 py-1 outline-none"
    />
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5 text-white/70"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
      />
    </svg>
  </div>

  {/* Right Icons */}
  <div className="flex items-center gap-4 ml-4">
    {/* Notification Icon */}
    <button className="relative p-2 rounded-full bg-white/20 hover:bg-white/30">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-white"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
        />
      </svg>
      {/* Badge */}
      <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full">
        3
      </span>
    </button>

    {/* Profile Icon */}
    <button className="p-2 rounded-full bg-white/20 hover:bg-white/30">
      <img
        src="https://i.pravatar.cc/40"
        alt="Profile"
        className="h-8 w-8 rounded-full object-cover"
      />
    </button>
  </div>
</div>

{/* Overview */}
{activeTab === "overview" && (
  <div>
    <h1 className="text-2xl font-bold mb-6">Admin Dashboard Overview</h1>

    {/* Stat Cards - Top Row */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-white/20 p-4 rounded shadow text-center">
        <h2 className="text-sm font-semibold">👥 Total Students Registered</h2>
        <p className="text-xl mt-1">{students.length}</p>
      </div>
      <div className="bg-white/20 p-4 rounded shadow text-center">
        <h2 className="text-sm font-semibold">🎉 Total Events Created</h2>
        <p className="text-xl mt-1">{events.length}</p>
      </div>
      <div className="bg-white/20 p-4 rounded shadow text-center">
        <h2 className="text-sm font-semibold">⏳ Pending Approvals</h2>
        <p className="text-xl mt-1">42</p>
      </div>
    </div>

    {/* Charts - Bottom Row */}
    <div className="flex flex-wrap gap-4">
      {/* Bar Chart */}
      <div className="bg-white/20 p-4 rounded shadow flex-1 min-w-[250px]">
        <h2 className="text-sm font-semibold mb-1">🕒 Upcoming Events per Month</h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={events.reduce((acc, e) => {
            const month = new Date(e.date).toLocaleString("default", { month: "short" });
            const existing = acc.find(item => item.month === month);
            if (existing) existing.count += 1;
            else acc.push({ month, count: 1 });
            return acc;
          }, [])}>
            <XAxis dataKey="month" stroke="#ffffff" />
            <YAxis stroke="#ffffff" />
            <Tooltip contentStyle={{ backgroundColor: "#2d2d2d", color: "#fff" }} />
            <Bar dataKey="count" fill="#4f46e5" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Line Chart */}
      <div className="bg-white/20 p-4 rounded shadow flex-1 min-w-[250px]">
        <h2 className="text-sm font-semibold mb-1">📈 Student Registrations Over Time</h2>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={students.reduce((acc, s) => {
            const month = new Date().toLocaleString("default", { month: "short" }); // assume added now
            const existing = acc.find(item => item.month === month);
            if (existing) existing.registrations += 1;
            else acc.push({ month, registrations: 1 });
            return acc;
          }, [])}>
            <CartesianGrid stroke="#555" strokeDasharray="3 3" />
            <XAxis dataKey="month" stroke="#ffffff" />
            <YAxis stroke="#ffffff" />
            <Tooltip contentStyle={{ backgroundColor: "#2d2d2d", color: "#fff" }} />
            <Legend wrapperStyle={{ color: "#fff", fontSize: 12 }} />
            <Line type="monotone" dataKey="registrations" stroke="#10b981" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Dummy Pie Chart */}
      <div className="bg-white/20 p-4 rounded shadow flex-1 min-w-[250px]">
        <h2 className="text-sm font-semibold mb-1">🍩 Dummy Pie Chart</h2>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={[
                { name: "Group A", value: 30 },
                { name: "Group B", value: 20 },
                { name: "Group C", value: 50 },
              ]}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={70}
              label={{ fill: "#fff", fontSize: 10 }}
            >
              {["#0088FE","#00C49F","#FFBB28"].map((color, index) => (
                <Cell key={index} fill={color} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ backgroundColor: "#2d2d2d", color: "#fff" }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
)}


          {/* Manage Students */}
          {activeTab === "students" && (
            <div>
              <h1 className="text-2xl font-bold mb-4">Manage Students</h1>
              <div className="overflow-x-auto">
                <table className="min-w-full border border-white/30 bg-white/10 backdrop-blur-md text-white rounded-lg">
                  <thead>
                    <tr className="bg-white/20 text-white">
                      <th className="px-4 py-2 border border-white/30">ID</th>
                      <th className="px-4 py-2 border border-white/30">Name</th>
                      <th className="px-4 py-2 border border-white/30">Department</th>
                      <th className="px-4 py-2 border border-white/30">Assigned Event ID</th>
                      <th className="px-4 py-2 border border-white/30">Email</th>
                      <th className="px-4 py-2 border border-white/30">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student) => (
                      <tr key={student.id} className="hover:bg-white/20 transition">
                        <td className="px-4 py-2 border border-white/30">{student.id}</td>
                        <td className="px-4 py-2 border border-white/30">{student.name}</td>
                        <td className="px-4 py-2 border border-white/30">{student.dept}</td>
                        <td className="px-4 py-2 border border-white/30">{student.eventId}</td>
                        <td className="px-4 py-2 border border-white/30">{student.email}</td>
                        <td className="px-4 py-2 border border-white/30">
                          <button className="bg-red-500/80 hover:bg-red-600 text-white px-3 py-1 rounded">
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Manage Events */}
          {activeTab === "events" && (
            <div>
              <h1 className="text-2xl font-bold mb-4">Manage Events</h1>
              <div className="overflow-x-auto">
                <table className="min-w-full border border-white/30 bg-white/10 backdrop-blur-md text-white text-sm rounded-lg">
                  <thead>
                    <tr className="bg-white/20 text-white">
                      <th className="p-2 border border-white/30">ID</th>
                      <th className="p-2 border border-white/30">Title</th>
                      <th className="p-2 border border-white/30">Description</th>
                      <th className="p-2 border border-white/30">Date</th>
                      <th className="p-2 border border-white/30">Time</th>
                      <th className="p-2 border border-white/30">Location</th>
                      <th className="p-2 border border-white/30">Club</th>
                      <th className="p-2 border border-white/30">Category</th>
                      <th className="p-2 border border-white/30">Image</th>
                      <th className="p-2 border border-white/30">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.map((event) => (
                      <tr key={event.id} className="hover:bg-white/20 transition">
                        <td className="p-2 border border-white/30">{event.id}</td>
                        <td className="p-2 border border-white/30">{event.title}</td>
                        <td className="p-2 border border-white/30">{event.description}</td>
                        <td className="p-2 border border-white/30">{event.date}</td>
                        <td className="p-2 border border-white/30">{event.time}</td>
                        <td className="p-2 border border-white/30">{event.location}</td>
                        <td className="p-2 border border-white/30">{event.clubName}</td>
                        <td className="p-2 border border-white/30">{event.category}</td>
                        <td className="p-2 border border-white/30">
                          {event.image ? <img src={URL.createObjectURL(event.image)} alt="event" className="h-12 w-12 object-cover rounded" /> : "N/A"}
                        </td>
                        <td className="p-2 border border-white/30 flex gap-2">
                          <button className="bg-green-500/80 hover:bg-green-600 text-white px-3 py-1 rounded" onClick={() => handleEdit(event)}>Edit</button>
                          <button className="bg-red-500/80 hover:bg-red-600 text-white px-3 py-1 rounded" onClick={() => handleDelete(event.id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Create/Edit Event */}
{activeTab === "createEvent" && (
  <div className="w-full flex justify-center">
    <div className="w-full max-w-5xl p-6 bg-white/20 backdrop-blur-md rounded shadow text-black">
      <h1 className="text-2xl font-bold mb-6 text-center">
        {editingEventId ? "Edit Event" : "Create Event"}
      </h1>
      <form onSubmit={handleSubmit} className="w-full space-y-6">

        {/* Title & Description */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-1 text-white">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full border border-white/50 bg-white/20 text-white p-2 rounded placeholder-white/70"
              required
            />
          </div>
          <div>
            <label className="block mb-1 text-white">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border border-white/50 bg-white/20 text-white p-2 rounded placeholder-white/70 h-full"
              required
            />
          </div>
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-1 text-white">Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full border border-white/50 bg-white/20 text-white p-2 rounded placeholder-white/70"
              required
            />
          </div>
          <div>
            <label className="block mb-1 text-white">Time</label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="w-full border border-white/50 bg-white/20 text-white p-2 rounded placeholder-white/70"
              required
            />
          </div>
        </div>

        {/* Location & Club */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-1 text-white">Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full border border-white/50 bg-white/20 text-white p-2 rounded placeholder-white/70"
              required
            />
          </div>
          <div>
            <label className="block mb-1 text-white">Club Name</label>
            <input
              type="text"
              name="clubName"
              value={formData.clubName}
              onChange={handleChange}
              className="w-full border border-white/50 bg-white/20 text-white p-2 rounded placeholder-white/70"
              required
            />
          </div>
        </div>

        {/* Category & Image */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-1 text-white">Category</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border border-white/50 bg-white/20 text-white p-2 rounded placeholder-white/70"
            />
          </div>
          <div>
            <label className="block mb-1 text-white">Image Upload</label>
            <input
              type="file"
              name="image"
              onChange={handleChange}
              className="w-full border border-white/50 bg-white/20 text-white p-2 rounded placeholder-white/70"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button
            type="submit"
            className="flex-1 border border-white/50 bg-blue-600/20 text-white px-4 py-2 rounded hover:bg-blue-600/40"
          >
            {editingEventId ? "Update" : "Submit"}
          </button>
          <button
            type="button"
            className="flex-1 bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
            onClick={() => {
              setFormData({
                title: "",
                description: "",
                date: "",
                time: "",
                location: "",
                clubName: "",
                category: "",
                image: null,
              });
              setEditingEventId(null);
            }}
          >
            Cancel
          </button>
        </div>

      </form>
    </div>
  </div>
)}



          {/* Clubs */}
          {activeTab === "clubs" && (
            <div>
              <h1 className="text-2xl font-bold mb-4">Clubs</h1>
              <div className="grid grid-cols-3 gap-4">
                {clubs.map((club, index) => (
                  <div key={index} className="bg-white/20 p-4 rounded shadow text-center">{club}</div>
                ))}
              </div>
            </div>
          )}

          {/* Admins */}
          {activeTab === "admins" && (
            <div>
              <h1 className="text-2xl font-bold mb-4">Admins</h1>
              <div className="grid grid-cols-3 gap-4">
                {admins.map((admin, index) => (
                  <div key={index} className="bg-white/20 p-4 rounded shadow text-center">
                    <h2 className="font-bold">{admin.name}</h2>
                    <p>{admin.email}</p>
                    <p className="mt-1 font-semibold">{admin.club}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
