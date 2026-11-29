import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

/**
 * Soft glow that eases after the pointer (Motion-Primitives style).
 * Drop it inside any element: the parent becomes the hover area.
 */
export default function Spotlight({ size = 320 }: { size?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(-size);
  const my = useMotionValue(-size);
  const opacity = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 22, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 120, damping: 22, mass: 0.6 });
  const so = useSpring(opacity, { stiffness: 200, damping: 30 });
  const left = useTransform(sx, (v) => v - size / 2);
  const top = useTransform(sy, (v) => v - size / 2);

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;
    const cs = getComputedStyle(parent);
    if (cs.position === "static") parent.style.position = "relative";
    parent.style.overflow = "hidden";
    const move = (e: PointerEvent) => {
      const r = parent.getBoundingClientRect();
      mx.set(e.clientX - r.left); my.set(e.clientY - r.top);
    };
    const enter = () => opacity.set(1);
    const leave = () => opacity.set(0);
    parent.addEventListener("pointermove", move);
    parent.addEventListener("pointerenter", enter);
    parent.addEventListener("pointerleave", leave);
    return () => {
      parent.removeEventListener("pointermove", move);
      parent.removeEventListener("pointerenter", enter);
      parent.removeEventListener("pointerleave", leave);
    };
  }, [mx, my, opacity]);

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute rounded-full"
      style={{
        width: size, height: size, left, top, opacity: so,
        background: "radial-gradient(circle at center, rgba(34,211,238,0.22), rgba(59,130,246,0.10) 40%, transparent 70%)",
      }}
    />
  );
}
