import { useState } from 'react'
import api from '../services/api'

export default function ChatbotWidget(){
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    { from:'bot', text:'হাই! ইভেন্ট রেজিস্ট্রেশন/ক্যানসেল/ডেডলাইন/সার্টিফিকেট নিয়ে জিজ্ঞেস করুন।' }
  ])

  const send = async () => {
    if(!input.trim()) return
    const my = { from:'me', text: input }
    setMessages(prev => [...prev, my])
    setInput('')
    try{
      const { data } = await api.post('/chatbot', { q: my.text })
      setMessages(prev => [...prev, { from:'bot', text: data.answer }])
    }catch(e){
      setMessages(prev => [...prev, { from:'bot', text:'সার্ভারে সমস্যা হলো। পরে চেষ্টা করুন।' }])
    }
  }

  return (
    <div className="fixed bottom-4 right-4">
      {open && (
        <div className="w-80 h-96 bg-white shadow-2xl rounded-2xl border flex flex-col overflow-hidden mb-2">
          <div className="p-3 font-semibold border-b">Eventify Bot</div>
          <div className="flex-1 p-3 space-y-2 overflow-y-auto">
            {messages.map((m,i)=>(
              <div key={i} className={m.from==='me'?'text-right':''}>
                <span className={"inline-block px-3 py-2 rounded-xl " + (m.from==='me'?'bg-zinc-900 text-white':'bg-zinc-100')}>{m.text}</span>
              </div>
            ))}
          </div>
          <div className="p-2 border-t flex gap-2">
            <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()} className="flex-1 border rounded-xl px-3 py-2" placeholder="Type..." />
            <button onClick={send} className="px-3 py-2 rounded-xl bg-zinc-900 text-white">Send</button>
          </div>
        </div>
      )}
      <button onClick={()=>setOpen(v=>!v)} className="px-4 py-2 rounded-full bg-zinc-900 text-white shadow">{open?'Close':'Chat'}</button>
    </div>
  )
}
