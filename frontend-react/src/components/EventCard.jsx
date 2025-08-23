import { Link } from 'react-router-dom'

export default function EventCard({ ev }){
  return (
    <div className="rounded-2xl shadow p-4 border bg-white flex flex-col">
      {ev.poster_path && <img className="rounded-xl aspect-video object-cover mb-3" src={`http://127.0.0.1:8000/storage/${ev.poster_path}`} alt={ev.title} />}
      <h3 className="font-semibold text-lg">{ev.title}</h3>
      <p className="text-sm text-zinc-600">{new Date(ev.date).toDateString()} • {ev.time}</p>
      <p className="text-sm text-zinc-600">📍 {ev.location} {ev.category ? `• ${ev.category}` : ''}</p>
      <div className="mt-3 flex gap-2">
        <Link to={`/events/${ev.id}`} className="px-3 py-1.5 rounded-lg bg-zinc-900 text-white">View</Link>
      </div>
    </div>
  )
}
