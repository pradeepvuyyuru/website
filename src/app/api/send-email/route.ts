import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); }
  catch { return NextResponse.json({ message: "Invalid JSON" }, { status: 400 }); }
  if (!body || typeof body !== "object") return NextResponse.json({ message: "Invalid message" }, { status: 400 });
  const { name, email, message } = body as Record<string, unknown>;
  if (typeof name !== "string" || !name.trim() || name.length > 120 || typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || typeof message !== "string" || !message.trim() || message.length > 5000) {
    return NextResponse.json({ message: "Please provide a valid name, email, and message." }, { status: 400 });
  }
  const service = process.env.EMAILJS_SERVICE_ID;
  const template = process.env.EMAILJS_TEMPLATE_ID;
  const key = process.env.EMAILJS_PUBLIC_KEY;
  if (!service || !template || !key) return NextResponse.json({ message: "Email is unavailable. Please contact me directly." }, { status: 503 });
  try {
    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ service_id: service, template_id: template, user_id: key, ...(process.env.EMAILJS_PRIVATE_KEY ? { accessToken: process.env.EMAILJS_PRIVATE_KEY } : {}), template_params: { name: name.trim(), email: email.trim(), message: message.trim(), subject: "New portfolio inquiry" } }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return NextResponse.json({ message: "Could not send message. Please try email instead." }, { status: 502 });
    return NextResponse.json({ message: "Message sent" });
  } catch { return NextResponse.json({ message: "Email service unavailable" }, { status: 502 }); }
}
