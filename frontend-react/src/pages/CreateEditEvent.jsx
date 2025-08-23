import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../services/api'

export default function CreateEditEvent({ mode }){
  const nav = useNavigate()
  const { id } = useParams()
  const [form, setForm] = useState({ title:'', description:'', date:'', time:'', location:'', category:'', capacity:'', deadline_at:'', room_key:'' })
  const [poster, setPoster] = useState(null)

  useEffect(() => {
    if(mode==='edit' && id){
      api.get(`/events/${id}`).then(({data}) => {
        setForm({
          title:data.title, description:data.description, date:data.date, time:data.time, location:data.location, category:data.category||'', capacity:data.capacity||'', deadline_at:data.deadline_at?data.deadline_at.slice(0,16):'', room_key: data.room_key||''
        })
      })
    }
  }, [mode, id])

  const submit = async (e) => {
    e.preventDefault()
    const fd = new FormData()
    Object.entries(form).forEach(([k,v]) => v!=='' && fd.append(k, v))
    if(poster) fd.append('poster', poster)
    if(mode==='create'){
      await api.post('/events', fd, { headers: { 'Content-Type':'multipart/form-data' } })
    }else{
      await api.post(`/events/${id}`, fd, { headers: { 'Content-Type':'multipart/form-data' } })
    }
    nav('/admin')
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-4">{mode==='create'?'Create Event':'Edit Event'}</h1>
      <form onSubmit={submit} className="grid grid-cols-2 gap-3">
        <input className="border rounded-xl px-3 py-2 col-span-2" placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
        <textarea className="border rounded-xl px-3 py-2 col-span-2" placeholder="Description" rows="5" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
        <input className="border rounded-xl px-3 py-2" type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} />
        <input className="border rounded-xl px-3 py-2" type="time" value={form.time} onChange={e=>setForm({...form,time:e.target.value})} />
        <input className="border rounded-xl px-3 py-2 col-span-2" placeholder="Location" value={form.location} onChange={e=>setForm({...form,location:e.target.value})} />
        <input className="border rounded-xl px-3 py-2" placeholder="Category" value={form.category} onChange={e=>setForm({...form,category:e.target.value})} />
        <input className="border rounded-xl px-3 py-2" type="number" placeholder="Capacity" value={form.capacity} onChange={e=>setForm({...form,capacity:e.target.value})} />
        <input className="border rounded-xl px-3 py-2 col-span-2" type="datetime-local" placeholder="Deadline" value={form.deadline_at} onChange={e=>setForm({...form,deadline_at:e.target.value})} />
        <input className="border rounded-xl px-3 py-2 col-span-2" placeholder="Room Key (unique room name/id)" value={form.room_key} onChange={e=>setForm({...form,room_key:e.target.value})} />
        <input className="border rounded-xl px-3 py-2 col-span-2" type="file" onChange={e=>setPoster(e.target.files[0])} />
        <button className="col-span-2 px-3 py-2 rounded-xl bg-zinc-900 text-white">{mode==='create'?'Create':'Save changes'}</button>
      </form>
    </div>
  )
}
