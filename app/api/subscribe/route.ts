import { NextResponse } from "next/server"
export async function POST(req: Request) {
  const { email } = await req.json().catch(()=>({}))
  if (!email || typeof email !== "string") return NextResponse.json({ error: "Invalid email" }, { status: 400 })
  // TODO: forward to your ESP/provider here
  return NextResponse.json({ ok: true })
}