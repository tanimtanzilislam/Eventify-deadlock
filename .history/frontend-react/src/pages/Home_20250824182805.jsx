import React from "react";
import { useNavigate } from "react-router-dom";
import EventsList from "../components/EventsList";
import Footer from "../components/Footer";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div
      className="p-6 min-h-screen flex flex-col bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage:
          "url('https://agendabrussels2.imgix.net/004a2b71108438b08b4c2d39af2e4173770c6408.jpg')",
      }}
    >
      {/* Login + Signup Buttons */}
      <div className="absolute top-6 right-6 flex gap-4">
        <button
          onClick={() => navigate("/login")} // redirect to /login
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Login
        </button>
        <button
          onClick={() => navigate("/signup")} // redirect to /signup
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
        >
          Signup
        </button>
      </div>

      {/* Hero Section */}
      <section className="text-center mb-8 text-white drop-shadow-lg">
        <h1 className="text-4xl font-extrabold mb-2">Welcome to Eventify</h1>
        <p className="text-lg">Explore upcoming club events and join the fun!</p>
      </section>

      {/* Featured Events */}
      <section className="flex-grow">
        <h2 className="text-3xl font-bold mb-6 text-white drop-shadow-md">
          Featured Events
        </h2>
        <EventsList />
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
