import Reveal from "../components/Animations/Reveal";
import { WHY } from "../lib/content";
import Spotlight from "../components/Animations/Spotlight";

export default function Why() {
  return (
    <section id="why" className="py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal><h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">Why Xinput</h2></Reveal>
        <div className="mt-16 grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w) => (
            <div key={w.title} className="group relative bg-ink p-8 md:p-10" data-cursor>
              <Spotlight size={320} />
              <div className="relative z-10">
                <w.icon className="size-6 text-cyan-300 transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.5} />
                <h3 className="mt-8 font-display text-xl font-bold">{w.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{w.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
