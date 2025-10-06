import Link from "next/link"
export default function Footer(){
  return (
    <footer className="mt-24 border-t border-white/10">
      <div className="container py-12 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <p className="text-slate-400">© Cleanroom {new Date().getFullYear()}</p>
        <nav className="flex gap-6 text-sm">
          <Link href="/privacy" className="text-slate-400 hover:text-slate-200">Privacy</Link>
          <Link href="/terms" className="text-slate-400 hover:text-slate-200">Terms</Link>
          <Link href="/blog" className="text-slate-400 hover:text-slate-200">Blog</Link>
        </nav>
      </div>
    </footer>
  )
}