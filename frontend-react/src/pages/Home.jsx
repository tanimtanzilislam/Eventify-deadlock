import { useEffect, useState } from 'react'
import api from '../services/api'
import EventCard from '../components/EventCard'
import ChatbotWidget from '../components/ChatbotWidget'

export default function Home(){
  const [events, setEvents] = useState([])
  const [filters, setFilters] = useState({ keyword:'', category:'' })

  const load = async () => {
    const { data } = await api.get('/events', { params: filters })
    setEvents(data.data || data)
  }

  useEffect(()=>{ load() }, [])

  const apply = async () => { load() }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Upcoming Events</h1>
        <div className="flex gap-2">
          <input placeholder="Search..." className="border rounded-xl px-3 py-1.5" value={filters.keyword} onChange={e=>setFilters({...filters,keyword:e.target.value})} />
          <input placeholder="Category" className="border rounded-xl px-3 py-1.5" value={filters.category} onChange={e=>setFilters({...filters,category:e.target.value})} />
          <button onClick={apply} className="px-3 py-1.5 rounded-xl bg-zinc-900 text-white">Filter</button>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {events.map(ev => <EventCard key={ev.id} ev={ev} />)}
      </div>
      <ChatbotWidget />
    </div>
  )
}
