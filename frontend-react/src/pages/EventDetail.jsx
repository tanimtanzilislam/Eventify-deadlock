import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'

export default function EventDetail(){
  const { id } = useParams()
  const [ev, setEv] = useState(null)
  const load = async () => {
    const { data } = await api.get(`/events/${id}`)
    setEv(data)
  }
  useEffect(()=>{ load() }, [id])

  const register = async () => {
    await api.post(`/events/${id}/register`)
    alert('Registered!')
  }
  const unregister = async () => {
    await api.delete(`/events/${id}/unregister`)
    alert('Unregistered!')
  }

  if(!ev) return null
  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          {ev.poster_path && <img className="rounded-2xl w-full" src={`http://127.0.0.1:8000/storage/${ev.poster_path}`} />}
        </div>
        <div>
          <h1 className="text-2xl font-bold mb-2">{ev.title}</h1>
          <div className="text-sm text-zinc-600 mb-3">{new Date(ev.date).toDateString()} • {ev.time} • {ev.location}</div>
          <p className="mb-4 whitespace-pre-wrap">{ev.description}</p>
          <div className="flex gap-2">
            <button onClick={register} className="px-3 py-1.5 rounded-xl bg-zinc-900 text-white">Register</button>
            <button onClick={unregister} className="px-3 py-1.5 rounded-xl border">Unregister</button>
          </div>
          <div className="mt-4 text-sm text-zinc-600">Registered: {ev.registrations?.length ?? ev.registrations_count}</div>
        </div>
      </div>
    </div>
  )
}
