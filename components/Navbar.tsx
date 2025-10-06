"use client"
import Link from "next/link"
import { site } from "@/site.config"
import { useState } from "react"
export default function Navbar(){
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur">
      <div className="container flex items-center justify-between h-14">
        <Link href="/" className="flex items-center gap-2">
          <svg width="22" height="22" viewBox="0 0 24 24" className="text-brand-500"><path d="M12 2l8 4v8l-8 4-8-4V6l8-4z" fill="currentColor"/></svg>
          <span className="font-semibold">{site.name}</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {site.nav.map(n => <Link key={n.href} href={n.href} className="text-slate-300 hover:text-white">{n.label}</Link>)}
          <Link href="/#waitlist" className="btn btn-primary">Join waitlist</Link>
        </nav>
        <button className="md:hidden btn btn-ghost" onClick={()=>setOpen(!open)} aria-label="Menu">☰</button>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/10 bg-black/60">
          <div className="container py-3 flex flex-col gap-3">
            {site.nav.map(n => <Link key={n.href} href={n.href} className="text-slate-300">{n.label}</Link>)}
            <Link href="/#waitlist" className="btn btn-primary w-full text-center">Join waitlist</Link>
          </div>
        </div>
      )}
    </header>
  )
}