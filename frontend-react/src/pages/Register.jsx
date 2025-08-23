import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../services/auth'

export default function Register(){
  const { register } = useAuth()
  const nav = useNavigate()
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'student' })
  const [err, setErr] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    try{
      await register(form)
      nav('/')
    }catch(e){
      setErr('রেজিস্ট্রেশন ব্যর্থ। ইনপুট চেক করুন।')
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-4">Sign up</h1>
      {err && <div className="mb-3 text-red-600">{err}</div>}
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full border rounded-xl px-3 py-2" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <input className="w-full border rounded-xl px-3 py-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        <input className="w-full border rounded-xl px-3 py-2" type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
        <select className="w-full border rounded-xl px-3 py-2" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>
        <button className="w-full px-3 py-2 rounded-xl bg-zinc-900 text-white">Create account</button>
      </form>
      <p className="mt-3 text-sm">Have an account? <Link className="underline" to="/login">Login</Link></p>
    </div>
  )
}
