import { Link } from 'react-router-dom'
import { useAuth } from '../services/auth'

export default function Navbar(){
  const { user, logout } = useAuth()
  return (
    <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
        <Link to="/" className="font-bold text-xl">Eventify</Link>
        <nav className="ml-auto flex items-center gap-3">
          {!user && <>
            <Link className="px-3 py-1.5 rounded-lg border hover:bg-zinc-50" to="/login">Login</Link>
            <Link className="px-3 py-1.5 rounded-lg bg-zinc-900 text-white" to="/register">Sign up</Link>
          </>}
          {user && <>
            {user.role === 'student' && <Link className="px-3 py-1.5 rounded-lg hover:bg-zinc-50" to="/student">Dashboard</Link>}
            {user.role === 'admin' && <Link className="px-3 py-1.5 rounded-lg hover:bg-zinc-50" to="/admin">Admin</Link>}
            <button onClick={logout} className="px-3 py-1.5 rounded-lg border">Logout</button>
          </>}
        </nav>
      </div>
    </header>
  )
}
