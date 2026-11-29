import { useEffect, useState } from "react";
import { motion } from "motion/react";

export default function Loader({ onDone }: { onDone: () => void }) {
  const [p, setP] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const v = Math.min(1, (now - start) / 1200);
      setP(Math.round(v * 100));
      if (v < 1) raf = requestAnimationFrame(tick);
      else onDone();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-end justify-between bg-ink p-6 md:p-12"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      role="status"
      aria-label="Loading"
    >
      <span className="font-display text-2xl font-bold tracking-tight">XINPUT</span>
      <span className="font-display text-[clamp(4rem,14vw,10rem)] font-extrabold leading-none text-cyan-300 tabular-nums">{p}</span>
    </motion.div>
  );
}
