import Link from "next/link"
import { site } from "@/site.config"
export const metadata = { title: "Blog — Cleanroom" }
export default function BlogIndex(){
  return (
    <section className="py-12">
      <h1 className="text-3xl font-semibold">Blog</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {site.posts.map(p => (
          <article key={p.slug} className="card p-5">
            <h2 className="text-xl font-semibold"><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2>
            <p className="text-slate-400 text-sm mt-1">{p.date}</p>
            <Link className="btn btn-ghost mt-4 inline-block" href={`/blog/${p.slug}`}>Read →</Link>
          </article>
        ))}
      </div>
    </section>
  )
}