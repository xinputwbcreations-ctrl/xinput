
import { useState, type FormEvent } from "react";
import Button from "../Buttons/Button";
import { PROJECT_TYPES } from "../../lib/content";
import { supabase } from "../../lib/supabase";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full border-b border-white/20 bg-transparent py-3 text-white placeholder:text-white/35 transition-colors focus:border-cyan-300 focus:outline-none";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    setStatus("sending");

    try {
      const { error } = await supabase.from("enquiries").insert({
        name: String(formData.get("name") ?? "").trim(),
        email: String(formData.get("email") ?? "").trim(),
        business_name:
          String(formData.get("business") ?? "").trim() || null,
        service: String(formData.get("projectType") ?? ""),
        message: String(formData.get("message") ?? "").trim(),
      });

      if (error) {
        throw error;
      }

      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error("Enquiry submission failed:", error);
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <label className="block text-sm text-white/60">
          Name
          <input
            name="name"
            required
            autoComplete="name"
            className={field}
            placeholder="Your name"
          />
        </label>

        <label className="block text-sm text-white/60">
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className={field}
            placeholder="you@example.com"
          />
        </label>
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <label className="block text-sm text-white/60">
          Business name (optional)
          <input
            name="business"
            autoComplete="organization"
            className={field}
            placeholder="Company or brand"
          />
        </label>

        <label className="block text-sm text-white/60">
          Project type
          <select
            name="projectType"
            required
            defaultValue=""
            className={`${field} [&>option]:bg-ink`}
          >
            <option value="" disabled>
              Choose one
            </option>
            {PROJECT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block text-sm text-white/60">
        Project description
        <textarea
          name="message"
          required
          rows={4}
          className={`${field} resize-none`}
          placeholder="What do you want to build, and by when?"
        />
      </label>

      <div className="flex flex-wrap items-center gap-5">
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </Button>

        <p className="text-sm" role="status" aria-live="polite">
          {status === "sent" && (
            <span className="text-cyan-300">
              Message sent. We'll reply by email.
            </span>
          )}

          {status === "error" && (
            <span className="text-rose-300">
              Couldn't send your message. Try again, or use WhatsApp or email.
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
