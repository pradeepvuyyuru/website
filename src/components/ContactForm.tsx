"use client";
import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const response = await fetch("/api/send-email", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: data.get("name"), email: data.get("email"), message: data.get("message"), subject: "New portfolio inquiry" }), signal: AbortSignal.timeout(15000) });
      if (!response.ok) throw new Error("Could not send message");
      setStatus("sent"); form.reset();
    } catch { setStatus("error"); }
  }
  return <form className="contact-form" onSubmit={submit}><div className="form-row"><label htmlFor="contact-name">Your name<input id="contact-name" name="name" autoComplete="name" required maxLength={120} placeholder="Alex Morgan" /></label><label htmlFor="contact-email">Email address<input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="alex@example.com" /></label></div><label htmlFor="contact-message">What’s on your mind?<textarea id="contact-message" name="message" required maxLength={5000} rows={4} placeholder="Tell me a little about your idea…" /></label><div className="form-submit"><button className="button button-dark" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message ↗"}</button><p className="form-status" role="status">{status === "sent" && "Thanks! Your message has been sent."}{status === "error" && <>Couldn’t send. Please try again or <a href="mailto:pvuyyuru022@gmail.com">email me directly</a>.</>}</p></div></form>;
}
