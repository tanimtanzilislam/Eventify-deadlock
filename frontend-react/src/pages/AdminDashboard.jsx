import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

export default function AdminDashboard(){
  const [events, setEvents] = useState([])
  const [stats, setStats] = useState(null)

  const load = async () => {
    const { data } = await api.get('/events')
    setEvents(data.data || data)
    const s = await api.get('/admin/stats')
    setStats(s.data)
  }
  useEffect(()=>{ load() }, [])

  const remove = async (id) => {
    if(confirm('Delete this event?')){
      await api.delete(`/events/${id}`)
      load()
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <Link to="/admin/create" className="px-3 py-1.5 rounded-xl bg-zinc-900 text-white">Create Event</Link>
      </div>

      {stats && (
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="p-4 rounded-2xl border bg-white"><div className="text-sm text-zinc-600">Total Events</div><div className="text-2xl font-bold">{stats.totalEvents}</div></div>
          <div className="p-4 rounded-2xl border bg-white"><div className="text-sm text-zinc-600">Upcoming</div><div className="text-2xl font-bold">{stats.upcoming}</div></div>
          <div className="p-4 rounded-2xl border bg-white"><div className="text-sm text-zinc-600">Total Attendees</div><div className="text-2xl font-bold">{stats.totalAttendees}</div></div>
        </div>
      )}

      <div className="space-y-3">
        {events.map(ev => (
          <div key={ev.id} className="p-4 rounded-2xl border bg-white flex items-center justify-between">
            <div>
              <div className="font-semibold">{ev.title}</div>
              <div className="text-sm text-zinc-600">{new Date(ev.date).toDateString()} • {ev.time} • {ev.location}</div>
            </div>
            <div className="flex gap-2">
              <Link to={`/admin/edit/${ev.id}`} className="px-3 py-1.5 rounded-xl border">Edit</Link>
              <button onClick={()=>remove(ev.id)} className="px-3 py-1.5 rounded-xl border">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
