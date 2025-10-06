import type { Metadata } from "next"
import "./globals.css"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

export const metadata: Metadata = {
  title: "Cleanroom — Clean, prove, and synthesize your training data",
  description: "A free-first platform to clean, deduplicate, redact PII, and generate synthetic data with signed provenance for LLM training.",
  openGraph: { images: ["/og.png"] }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="fixed inset-0 gradient pointer-events-none" />
        <Navbar />
        <main className="container">{children}</main>
        <Footer />
      </body>
    </html>
  )
}