"use client"
import { useState } from "react"
export default function WaitlistForm(){
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<null | "ok" | "err">(null)
  async function onSubmit(e: React.FormEvent){
    e.preventDefault()
    setStatus(null)
    try {
      const res = await fetch("/api/subscribe", { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify({ email }) })
      setStatus(res.ok ? "ok" : "err")
      if (res.ok) setEmail("")
    } catch { setStatus("err") }
  }
  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-lg gap-2">
      <input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com"
        className="flex-1 rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-brand-500/40"/>
      <button className="btn btn-primary">Notify me</button>
      {status==="ok" && <p className="text-sm text-emerald-400 ml-2">Added!</p>}
      {status==="err" && <p className="text-sm text-rose-400 ml-2">Something went wrong.</p>}
    </form>
  )
}