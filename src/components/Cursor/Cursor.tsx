import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 450, damping: 38, mass: 0.4 });
  const ry = useSpring(y, { stiffness: 450, damping: 38, mass: 0.4 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHover(!!(e.target as HTMLElement).closest("a, button, [data-cursor]"));
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;
  return (
    <div aria-hidden="true">
      <motion.div className="pointer-events-none fixed left-0 top-0 z-[150]" style={{ x, y }}>
        <div className="-translate-x-1/2 -translate-y-1/2 size-1.5 rounded-full bg-cyan-300" />
      </motion.div>
      <motion.div className="pointer-events-none fixed left-0 top-0 z-[150]" style={{ x: rx, y: ry }}>
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/50"
          animate={{ width: hover ? 64 : 34, height: hover ? 64 : 34, backgroundColor: hover ? "rgba(34,211,238,0.10)" : "rgba(34,211,238,0)" }}
          transition={{ duration: 0.25 }}
        />
      </motion.div>
    </div>
  );
}
