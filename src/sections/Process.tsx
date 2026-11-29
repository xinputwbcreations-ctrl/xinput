import { useRef } from "react";
import { motion, useScroll } from "motion/react";
import Reveal from "../components/Animations/Reveal";
import { PROCESS } from "../lib/content";

export default function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });

  return (
    <section id="process" className="py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">How we work</h2>
              <p className="mt-4 max-w-sm text-white/55">Six steps, in order. You see progress at every stage, and nothing launches without your sign-off.</p>
            </Reveal>
          </div>
        </div>

        <ol ref={ref} className="relative lg:col-span-7">
          <span className="absolute bottom-0 left-[1.1rem] top-0 w-px bg-white/10" aria-hidden="true" />
          <motion.span className="absolute bottom-0 left-[1.1rem] top-0 w-px origin-top bg-linear-to-b from-cyan-300 to-violet-400" style={{ scaleY: scrollYProgress }} aria-hidden="true" />
          {PROCESS.map((s, i) => (
            <li key={s.title} className="relative pb-16 pl-16 last:pb-0">
              <motion.span
                className="absolute left-0 top-0 flex size-9 items-center justify-center rounded-full border bg-ink font-display text-sm font-bold"
                initial={{ borderColor: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.4)" }}
                whileInView={{ borderColor: "#22d3ee", color: "#67e8f9" }}
                viewport={{ margin: "-45% 0px -45% 0px" }}
              >
                {i + 1}
              </motion.span>
              <Reveal>
                <h3 className="font-display text-2xl font-bold md:text-3xl">{s.title}</h3>
                <p className="mt-3 max-w-md text-white/60">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
