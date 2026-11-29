import { useState, type FormEvent } from "react";
import Button from "../Buttons/Button";
import { SITE } from "../../lib/config";
import { PROJECT_TYPES } from "../../lib/content";

type Status = "idle" | "sending" | "sent" | "error";

const field = "w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/35 transition-colors focus:border-cyan-300 focus:outline-none";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const connected = SITE.formEndpoint.length > 0;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!connected) return;
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(SITE.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-7" noValidate={false}>
      <div className="grid gap-7 sm:grid-cols-2">
        <label className="block text-sm text-white/60">Name
          <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
        </label>
        <label className="block text-sm text-white/60">Email
          <input name="email" type="email" required autoComplete="email" className={field} placeholder="you@example.com" />
        </label>
      </div>
      <div className="grid gap-7 sm:grid-cols-2">
        <label className="block text-sm text-white/60">Business name (optional)
          <input name="business" autoComplete="organization" className={field} placeholder="Company or brand" />
        </label>
        <label className="block text-sm text-white/60">Project type
          <select name="projectType" required defaultValue="" className={`${field} [&>option]:bg-ink`}>
            <option value="" disabled>Choose one</option>
            {PROJECT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>
      </div>
      <label className="block text-sm text-white/60">Project description
        <textarea name="message" required rows={4} className={`${field} resize-none`} placeholder="What do you want to build, and by when?" />
      </label>

      <div className="flex flex-wrap items-center gap-5">
        <Button type="submit" disabled={!connected || status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </Button>
        <p className="text-sm" role="status" aria-live="polite">
          {!connected && <span className="text-white/45">The form isn't connected to a backend yet. Use WhatsApp or email.</span>}
          {status === "sent" && <span className="text-cyan-300">Message sent. We'll reply by email.</span>}
          {status === "error" && <span className="text-rose-300">Couldn't send your message. Try again, or use WhatsApp or email.</span>}
        </p>
      </div>
    </form>
  );
}
