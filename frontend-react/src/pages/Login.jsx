import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../services/auth'

export default function Login(){
  const { login } = useAuth()
  const nav = useNavigate()
  const [form, setForm] = useState({ email:'', password:'' })
  const [err, setErr] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    try{
      await login(form.email, form.password)
      nav('/')
    }catch(e){
      setErr('ইমেইল/পাসওয়ার্ড ভুল হতে পারে')
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      {err && <div className="mb-3 text-red-600">{err}</div>}
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full border rounded-xl px-3 py-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        <input className="w-full border rounded-xl px-3 py-2" placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
        <button className="w-full px-3 py-2 rounded-xl bg-zinc-900 text-white">Login</button>
      </form>
      <p className="mt-3 text-sm">No account? <Link className="underline" to="/register">Register</Link></p>
    </div>
  )
}
