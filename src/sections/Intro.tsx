import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import SplitText from "../components/Animations/SplitText";
import Reveal from "../components/Animations/Reveal";
import Counter from "../components/Animations/Counter";

const STATS = [
  { to: 6, suffix: "", label: "Services, from landing pages to web apps" },
  { to: 6, suffix: "", label: "Steps in every project, from discovery to launch" },
  { to: 60, suffix: " fps", label: "Animation target on capable devices" },
];

export default function Intro() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["8%", "-18%"]);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden py-32 md:py-44">
      <motion.div style={{ x }} className="outline-text pointer-events-none absolute -top-4 left-0 select-none whitespace-nowrap font-display text-[26vw] font-extrabold leading-none" aria-hidden="true">
        XINPUT XINPUT
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-6">
        <h2 className="font-display text-[clamp(1.5rem,5.2vw,4.4rem)] font-bold leading-[1] tracking-tight">
          <SplitText lines={["NOT JUST WEBSITES.", "DIGITAL EXPERIENCES."]} />
        </h2>

        <div className="mt-20 grid gap-16 md:grid-cols-2">
          <Reveal>
            <p className="max-w-md text-lg leading-relaxed text-white/70">
              Xinput is a web development studio for businesses, startups and individuals. We build websites, online stores, landing pages, portfolios and custom web applications.
            </p>
            <p className="mt-6 max-w-md leading-relaxed text-white/50">
              Every project is designed around how people will actually use it, and engineered to load quickly and run smoothly on every screen.
            </p>
          </Reveal>

          <dl className="divide-y divide-white/10 border-y border-white/10">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1} className="flex items-baseline justify-between gap-6 py-6">
                <dd className="font-display text-5xl font-bold text-cyan-300 tabular-nums"><Counter to={s.to} suffix={s.suffix} /></dd>
                <dt className="max-w-[16rem] text-right text-sm text-white/55">{s.label}</dt>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
