import React, { useState } from "react";
import EventsList from "../components/EventsList";
import Footer from "../components/Footer";
import Login from "../components/Login"; 
import Signup from "../components/Signup";  
import Sidebar from "../components/Sidebar";

export default function Home() {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  const closeModals = () => {
    setShowLogin(false);
    setShowSignup(false);
  };

  return (

    <div className="min-h-screen flex">
  {/* Sidebar */}
  <Sidebar />
    <div
      className="p-6 min-h-screen flex flex-col bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: "url('https://agendabrussels2.imgix.net/004a2b71108438b08b4c2d39af2e4173770c6408.jpg')" }}
    >
      {/* Login + Signup Buttons */}
      <div className="absolute top-6 right-6 flex gap-4">
        <button 
          onClick={() => { setShowLogin(true); setShowSignup(false); }}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Login
        </button>
        <button 
          onClick={() => { setShowSignup(true); setShowLogin(false); }}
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
        <h2 className="text-3xl font-bold mb-6 text-white drop-shadow-md">Featured Events</h2>
        <EventsList />
      </section>

      {/* Footer */}
      <Footer />

      {/* Modal Overlay */}
      {(showLogin || showSignup) && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={closeModals}
        >
          <div 
            className="relative bg-white p-8 rounded-lg shadow-lg w-96"
            onClick={(e) => e.stopPropagation()} // Modal content e click dile close hobe na
          >
            {showLogin && <Login isModal={true} closeModal={closeModals} />}
            {showSignup && <Signup isModal={true} closeModal={closeModals} />}
          </div>
        </div>
      )}
    </div>
  );
}
