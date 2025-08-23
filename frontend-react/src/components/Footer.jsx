import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 text-white py-8 mt-10 rounded-t-3xl shadow-lg">
      <div className="container mx-auto text-center">
        <p className="mb-4 font-semibold text-lg">© 2025 Eventify. All rights reserved.</p>
        <div className="flex justify-center gap-6">
          <a href="#" className="hover:text-yellow-300 font-medium transition">Facebook</a>
          <a href="#" className="hover:text-yellow-300 font-medium transition">Instagram</a>
          <a href="#" className="hover:text-yellow-300 font-medium transition">Twitter</a>
        </div>
      </div>
    </footer>
  );
}
