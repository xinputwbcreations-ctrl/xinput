import { lazy, Suspense } from "react";
import { motion } from "motion/react";
import SplitText from "../components/Animations/SplitText";
import Button from "../components/Buttons/Button";
import Spotlight from "../components/Animations/Spotlight";
import { EASE } from "../lib/content";

const ParticleField = lazy(() => import("../components/Hero/ParticleField"));
const START = 1.5; // wait for the loader to lift

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-32 md:items-center md:pb-0">
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_68%_50%,rgba(34,211,238,0.10),transparent_70%),radial-gradient(40%_40%_at_85%_20%,rgba(139,92,246,0.12),transparent_70%)]" />
      <Suspense fallback={null}><ParticleField /></Suspense>
      <Spotlight size={620} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-ink to-transparent" />

      <div className="relative mx-auto w-full max-w-[120rem] px-6 md:px-12">
        <h1 className="font-display text-[calc((100vw-3.5rem)/15.6)] font-extrabold leading-[0.98] tracking-tight md:text-[min(calc((100vw-8rem)/15.6),9rem)]">
          <SplitText lines={["WE BUILD", "DIGITAL", "EXPERIENCES."]} delay={START} />
        </h1>
        <motion.p
          className="mt-8 max-w-md text-base leading-relaxed text-white/65 md:text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: START + 0.9, duration: 0.9, ease: EASE }}
        >
          From ambitious ideas to powerful digital experiences. We design and develop websites that help businesses move forward.
        </motion.p>
        <motion.div
          className="mt-10 flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: START + 1.1, duration: 0.9, ease: EASE }}
        >
          <Button href="#contact">Start a Project</Button>
          <Button href="#projects" variant="ghost">Explore Our Work</Button>
        </motion.div>
      </div>
    </section>
  );
}
