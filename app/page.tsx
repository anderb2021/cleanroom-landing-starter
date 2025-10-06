import Link from "next/link"
import WaitlistForm from "@/components/WaitlistForm"

export default function HomePage(){
  return (
    <section className="py-16">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
          Clean, prove, and synthesize your training data
        </h1>
        <p className="lead mt-4">
          Upload JSONL, get deduped & PII-safe outputs, signed provenance,
          and gap-filling synthetic data—side by side.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link href="/#waitlist" className="btn btn-primary">Join waitlist</Link>
          <Link href="/blog" className="btn btn-ghost">Read the blog</Link>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mt-16">
        {[
          {title:"Cleaning", body:"Normalize, language-ID, dedup (MinHash/LSH), PII masking, and quality scoring."},
          {title:"Provenance", body:"Per-run manifest with hashes, drop reasons, and optional KMS signature."},
          {title:"Synthetic", body:"Generate gap-filling data with leakage checks, watermarking, and the same cleaner."},
        ].map((c) => (
          <div key={c.title} className="card p-6">
            <h3 className="text-lg font-semibold">{c.title}</h3>
            <p className="text-slate-300 mt-2">{c.body}</p>
          </div>
        ))}
      </div>

      <div id="waitlist" className="mt-20 text-center">
        <h2 className="text-2xl font-semibold">Be first to try Cleanroom</h2>
        <p className="text-slate-300 mt-2">We’re opening access soon. Leave your email and we’ll ping you.</p>
        <div className="mt-6 flex justify-center">
          <WaitlistForm />
        </div>
        <p className="text-xs text-slate-500 mt-3">We’ll send 1–2 emails. No spam.</p>
      </div>
    </section>
  )
}