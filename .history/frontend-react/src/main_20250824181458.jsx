import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import Home from './pages/Home'
import StudentDashboard from './pages/Student/StudentDashboard'
//import StudentDashboard from "./pages/StudentDashboard";
import MyEvents from "./pages/MyEvents";
import AllEvents from "./pages/AllEvents";
import EventDetail from "./components/EventDetail";
import Login from "../components/Login"; 
import Signup from "../components/Signup";  



import AdminDashboard from "./pages/Admin/AdminDashboard";
//import CertificateButton from '../components/CertificateButton'
//import EventDetails from "./pages/EventDetails";

// Navbar ও AuthProvider বাদ দেওয়া হয়েছে

function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
       // <Route path="/student-dashboard" element={<StudentDashboard />} />
       <Route path="/dashboard/my-events" element={<MyEvents />} />
       <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/dashboard/all-events" element={<AllEvents />} />
        <Route path="/event/:id" element={<EventDetail />} />
         <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
