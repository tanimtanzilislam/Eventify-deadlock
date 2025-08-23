import { useEffect, useState } from 'react'
import api from '../services/api'

export default function StudentDashboard(){
  const [regs, setRegs] = useState([])
  const load = async () => {
    const { data } = await api.get('/my/registrations')
    setRegs(data)
  }
  useEffect(()=>{ load() }, [])

  const unregister = async (id) => {
    await api.delete(`/events/${id}/unregister`)
    load()
  }

  const certificate = async (id) => {
    const url = `http://127.0.0.1:8000/api/events/${id}/certificate`
    window.open(url, '_blank')
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-4">My Events</h1>
      <div className="space-y-3">
        {regs.map(r => (
          <div key={r.id} className="p-4 rounded-2xl border bg-white flex items-center justify-between">
            <div>
              <div className="font-semibold">{r.event.title}</div>
              <div className="text-sm text-zinc-600">{new Date(r.event.date).toDateString()} • {r.event.time} • {r.event.location}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={()=>unregister(r.event_id)} className="px-3 py-1.5 rounded-xl border">Unregister</button>
              <button onClick={()=>certificate(r.event_id)} className="px-3 py-1.5 rounded-xl bg-zinc-900 text-white">Certificate</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
