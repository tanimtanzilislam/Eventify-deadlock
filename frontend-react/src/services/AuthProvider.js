import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api';

const AuthCtx = createContext(null);

export function AuthProvider({ children }){
  const [user,setUser] = useState(()=>JSON.parse(localStorage.getItem('eventify_user')) || null);
  const [token,setToken] = useState(()=>localStorage.getItem('eventify_token') || null);

  useEffect(()=>{ if(user)localStorage.setItem('eventify_user',JSON.stringify(user)); else localStorage.removeItem('eventify_user'); },[user]);
  useEffect(()=>{ if(token)localStorage.setItem('eventify_token',token); else localStorage.removeItem('eventify_token'); },[token]);

  const register = async(payload)=>{ const res = await api.post('/register',payload); setUser(res.data.user); setToken(res.data.token); return res.data; }
  const login = async(payload)=>{ const res = await api.post('/login',payload); setUser(res.data.user); setToken(res.data.token); return res.data; }
  const logout = async()=>{ if(token) await api.post('/logout'); setUser(null); setToken(null); }

  return <AuthCtx.Provider value={{user,token,register,login,logout,setUser}}>{children}</AuthCtx.Provider>
}

export const useAuth = ()=>useContext(AuthCtx);
