import { motion } from "motion/react";
import Reveal from "../components/Animations/Reveal";
import { SERVICES, EASE } from "../lib/content";
import Spotlight from "../components/Animations/Spotlight";

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal><h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">What we build</h2></Reveal>

        <Reveal>
          <div className="mt-7 inline-flex flex-wrap items-center gap-x-3 gap-y-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-5 py-3">
            <span className="text-sm font-medium text-white/65">
              Website packages
            </span>
            <span className="font-display text-xl font-bold tracking-tight text-cyan-200 md:text-2xl">
              starting at ₹4,999
            </span>
            <span className="text-xs text-white/45">
              Final pricing depends on scope
            </span>
          </div>
        </Reveal>

        <ul className="mt-16 border-t border-white/10">
          {SERVICES.map((s, i) => (
            <motion.li
              key={s.title}
              className="group relative border-b border-white/10"
              data-cursor
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.7, delay: i * 0.04, ease: EASE }}
            >
              <Spotlight size={420} />
              <div className="relative z-10 grid items-center gap-4 px-2 py-8 transition-transform duration-500 group-hover:translate-x-3 md:grid-cols-12 md:gap-8 md:py-10">
                <div className="flex items-center gap-5 md:col-span-6">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full border transition-transform duration-700 group-hover:rotate-[360deg]" style={{ borderColor: s.accent, color: s.accent }}>
                    <s.icon className="size-5" strokeWidth={1.5} />
                  </span>
                  <h3 className="font-display text-xl font-bold md:text-3xl">{s.title}</h3>
                </div>
                <p className="text-white/60 md:col-span-4">{s.text}</p>
                <p className="text-sm md:col-span-2 md:text-right" style={{ color: s.accent }}>{s.tag}</p>
              </div>
              <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100" style={{ background: s.accent }} />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
