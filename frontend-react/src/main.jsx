import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './index.css'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import StudentDashboard from './pages/StudentDashboard'
import AdminDashboard from './pages/AdminDashboard'
import EventDetail from './pages/EventDetail'
import CreateEditEvent from './pages/CreateEditEvent'
import Navbar from './components/Navbar'
import { AuthProvider, useAuth } from './services/auth'

function PrivateRoute({ children, role }){
  const { user } = useAuth()
  if(!user) return <Navigate to="/login" replace />
  if(role && user.role !== role) return <Navigate to="/" replace />
  return children
}

function App(){
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/events/:id" element={<EventDetail />} />
          <Route path="/student" element={<PrivateRoute role="student"><StudentDashboard /></PrivateRoute>} />
          <Route path="/admin" element={<PrivateRoute role="admin"><AdminDashboard /></PrivateRoute>} />
          <Route path="/admin/create" element={<PrivateRoute role="admin"><CreateEditEvent mode="create" /></PrivateRoute>} />
          <Route path="/admin/edit/:id" element={<PrivateRoute role="admin"><CreateEditEvent mode="edit" /></PrivateRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
