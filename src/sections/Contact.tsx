import { Mail, MessageCircle } from "lucide-react";
import SplitText from "../components/Animations/SplitText";
import Reveal from "../components/Animations/Reveal";
import Button from "../components/Buttons/Button";
import ContactForm from "../components/Contact/ContactForm";
import WireTerrain from "../components/Terrain/WireTerrain";
import { SITE } from "../lib/config";

export default function Contact() {
  const wa = SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi Xinput, I'd like to talk about a project.")}` : undefined;
  const mail = SITE.email ? `mailto:${SITE.email}?subject=${encodeURIComponent("Project enquiry")}` : undefined;

  return (
    <section id="contact" className="relative overflow-hidden">
      <div className="relative flex min-h-[90svh] items-center justify-center px-6">
        <div className="absolute inset-0"><WireTerrain /></div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-ink to-transparent" />
        <h2 className="relative -mt-[8svh] text-center font-display text-[clamp(2rem,6vw,5.5rem)] font-extrabold leading-[0.98] tracking-tight drop-shadow-[0_2px_30px_rgba(5,6,10,0.6)]">
          <SplitText lines={["HAVE AN IDEA?", "LET'S BUILD IT."]} />
        </h2>
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 pb-28 md:pb-40 lg:grid-cols-12">
        <Reveal className="lg:col-span-7"><ContactForm /></Reveal>
        <Reveal delay={0.1} className="space-y-6 lg:col-span-4 lg:col-start-9">
          <p className="text-white/60">Prefer to talk directly? Reach out on either channel.</p>
          <div className="flex flex-col items-start gap-4">
            <Button href={wa} external variant="ghost" disabled={!wa}><MessageCircle className="size-4" />{wa ? "Chat on WhatsApp" : "WhatsApp (not set up)"}</Button>
            <Button href={mail} variant="ghost" disabled={!mail}><Mail className="size-4" />{mail ? "Send an email" : "Email (not set up)"}</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
