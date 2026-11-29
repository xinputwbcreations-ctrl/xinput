import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Dense, fluid particle sphere inspired by "Aquaria".
 * - 7 orbital layers, each rotating at its own speed and tilt
 * - fluid distortion (sine flow field) + core breathing
 * - morphs sphere -> ring -> galaxy disc every MORPH_SECONDS
 * - mouse repels nearby particles
 * - adapts particle count to the device and to measured frame time
 */
const LAYERS = 7;
const MORPH_SECONDS = 9;
const SHAPES = 3;
const PALETTE = ["#a5f3fc", "#22d3ee", "#38bdf8", "#3b82f6", "#8b5cf6"];
const TAU = Math.PI * 2;

function target(kind: number, u: number, v: number, w: number, layer: number): [number, number, number] {
  const k = layer / (LAYERS - 1);
  if (kind === 0) { // layered spherical shells
    const th = u * TAU, ph = Math.acos(2 * v - 1), r = (0.5 + k * 0.55) * (1 + (w - 0.5) * 0.1);
    return [r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th)];
  }
  if (kind === 1) { // nested torus
    const a = u * TAU, b = v * TAU, R = 1.05, r = 0.12 + k * 0.4;
    return [(R + r * Math.cos(b)) * Math.cos(a), r * Math.sin(b), (R + r * Math.cos(b)) * Math.sin(a)];
  }
  const rad = Math.sqrt(v) * 1.35, ang = u * TAU + rad * 2.6; // spiral galaxy disc
  return [rad * Math.cos(ang), (w - 0.5) * 0.12 * (1.3 - rad * 0.6), rad * Math.sin(ang)];
}

export default function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const mobile = window.innerWidth < 768;
    const cores = navigator.hardwareConcurrency || 4;
    const N = reduce ? 2500 : mobile ? 2200 : cores >= 8 ? 7000 : 4500;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let W = 0, H = 0;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const seed = new Float32Array(N * 3).map(() => Math.random());
    const cur = new Float32Array(N * 3);
    const tgt = new Float32Array(N * 3);
    const off = new Float32Array(N * 2);
    let shape = 0;

    const setShape = (kind: number) => {
      for (let i = 0; i < N; i++) {
        const t = target(kind, seed[i * 3], seed[i * 3 + 1], seed[i * 3 + 2], i % LAYERS);
        tgt[i * 3] = t[0]; tgt[i * 3 + 1] = t[1]; tgt[i * 3 + 2] = t[2];
      }
    };
    setShape(0);
    if (reduce) cur.set(tgt);
    else for (let i = 0; i < cur.length; i++) cur[i] = (Math.random() - 0.5) * 6;

    const m = { x: -9999, y: -9999 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      m.x = e.clientX - r.left; m.y = e.clientY - r.top;
    };
    const onLeave = () => { m.x = -9999; m.y = -9999; };
    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);

    const tc = new Float32Array(LAYERS), ts = new Float32Array(LAYERS);
    for (let l = 0; l < LAYERS; l++) { const a = 0.25 + l * 0.11; tc[l] = Math.cos(a); ts[l] = Math.sin(a); }
    const lc = new Float32Array(LAYERS), ls = new Float32Array(LAYERS);

    const fov = 3.2;
    let keep = 10;            // draw `keep` of every 10 particles; lowered if frames get slow
    let avg = 0.016, frames = 0;
    let raf = 0, last = performance.now(), t = 0;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) { last = now; return; }
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      t += dt;

      avg = avg * 0.95 + dt * 0.05;
      if (++frames % 90 === 0 && avg > 0.021 && keep > 4) keep--;

      const next = Math.floor(t / MORPH_SECONDS) % SHAPES;
      if (next !== shape) { shape = next; setShape(shape); }

      const ease = 1 - Math.exp(-2.4 * dt);
      for (let l = 0; l < LAYERS; l++) {
        const a = t * (0.08 + l * 0.05) * (l % 2 ? -1 : 1);
        lc[l] = Math.cos(a); ls[l] = Math.sin(a);
      }
      const scale = Math.min(W, H) * (mobile ? 0.52 : 0.5);
      const cx = mobile ? W / 2 : W * 0.68, cy = H * 0.52;
      const R = mobile ? 90 : 130;

      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";

      let prevGroup = -1;
      for (let i = 0; i < N; i++) {
        const i3 = i * 3;
        cur[i3] += (tgt[i3] - cur[i3]) * ease;
        cur[i3 + 1] += (tgt[i3 + 1] - cur[i3 + 1]) * ease;
        cur[i3 + 2] += (tgt[i3 + 2] - cur[i3 + 2]) * ease;
        if (i % 10 >= keep) continue;

        const L = i % LAYERS;
        const breathe = 1 + 0.035 * Math.sin(t * 0.9 + L * 0.6);
        const x = cur[i3] * breathe, y = cur[i3 + 1] * breathe, z = cur[i3 + 2] * breathe;

        const x1 = x * lc[L] + z * ls[L] + 0.035 * Math.sin(y * 3.1 + t * 0.9 + L);
        const z1 = -x * ls[L] + z * lc[L];
        const yb = y + 0.035 * Math.sin(z1 * 2.7 + t * 1.1 + L * 0.5);
        const y2 = yb * tc[L] - z1 * ts[L];
        const z2 = yb * ts[L] + z1 * tc[L];

        const p = fov / (fov + z2);
        const sx = cx + x1 * scale * p, sy = cy - y2 * scale * p;

        const dx = sx + off[i * 2] - m.x, dy = sy + off[i * 2 + 1] - m.y;
        const d = Math.hypot(dx, dy);
        if (d < R && d > 0.01) {
          const f = (1 - d / R) ** 2 * 12;
          off[i * 2] += (dx / d) * f; off[i * 2 + 1] += (dy / d) * f;
        }
        off[i * 2] *= 0.92; off[i * 2 + 1] *= 0.92;

        const group = ((i * PALETTE.length) / N) | 0;
        if (group !== prevGroup) { ctx.fillStyle = PALETTE[group]; prevGroup = group; }
        const size = (0.6 + seed[i3 + 2] * 1.1) * p * (mobile ? 1 : 1.15);
        ctx.globalAlpha = Math.min(0.85, 0.28 + (p - 0.6) * 0.65);
        ctx.fillRect(sx + off[i * 2], sy + off[i * 2 + 1], size, size);
      }
      if (reduce) cancelAnimationFrame(raf);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, [reduce]);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}
