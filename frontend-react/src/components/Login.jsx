import React, { useState } from "react";

export default function Login({ isModal, closeModal }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Email: ${email}, Password: ${password}`);
    if (isModal) closeModal(); // Close modal after login
  };

  return (
    <form onSubmit={handleSubmit} className={`w-full ${isModal ? '' : 'min-h-screen flex items-center justify-center bg-gray-100'} `}>
      <div className={`${isModal ? '' : 'bg-white p-8 rounded-lg shadow-lg w-96 mx-auto'} `}>
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
          required
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
          required
        />
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
          Login
        </button>
      </div>
    </form>
  );
}
