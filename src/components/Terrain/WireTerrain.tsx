import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Wireframe terrain with a striped sun, inspired by Originkit's "Wire Terrain".
 * Scrolls toward the camera; hovering raises a smooth hill under the pointer.
 * Hidden-line look: each row fills the area beneath it before its lines are drawn.
 */
const COLS = 56, ROWS = 34;
const BG = "#05060a";

export default function WireTerrain({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let W = 0, H = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const m = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, a: 0, ta: 0 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      m.tx = (e.clientX - r.left) / r.width; m.ty = (e.clientY - r.top) / r.height; m.ta = inside ? 1 : 0;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("resize", resize);

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);

    const px = new Float32Array(COLS + 1), py = new Float32Array(COLS + 1);
    const qx = new Float32Array(COLS + 1), qy = new Float32Array(COLS + 1);

    const draw = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      const horizon = H * 0.46, camY = 1.3, f = W * 0.18, cx = W / 2;

      // sun glow + sun + dark slits
      const sunR = Math.min(W, H) * 0.24, sy0 = horizon - sunR * 0.3;
      const glow = ctx.createRadialGradient(cx, sy0, sunR * 0.3, cx, sy0, sunR * 2.4);
      glow.addColorStop(0, "rgba(139,92,246,0.35)"); glow.addColorStop(1, "rgba(139,92,246,0)");
      ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
      const sg = ctx.createLinearGradient(0, sy0 - sunR, 0, sy0 + sunR);
      sg.addColorStop(0, "#c4b5fd"); sg.addColorStop(0.55, "#8b5cf6"); sg.addColorStop(1, "#22d3ee");
      ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(cx, sy0, sunR, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = BG;
      for (let k = 0; k < 6; k++) ctx.fillRect(cx - sunR, sy0 + sunR * (0.12 + k * 0.14), sunR * 2, 2 + k * 1.6);

      // pointer in world space (inverse of flat-ground projection)
      m.x += (m.tx - m.x) * 0.08; m.y += (m.ty - m.y) * 0.08; m.a += (m.ta - m.a) * 0.06;
      const my = m.y * H;
      const mwx = (m.x - 0.5) * 14;
      const mzd = my > horizon + 8 ? (camY * f) / (my - horizon) : 99;

      const travel = t * 0.9, k0 = Math.floor(travel), zoff = travel - k0;
      let have = false;

      for (let r = ROWS - 1; r >= 0; r--) {
        const zd = 0.9 + (r - zoff) * 0.42, zi = r + k0;
        for (let c = 0; c <= COLS; c++) {
          const x = (c / COLS - 0.5) * 14;
          const noise = Math.sin(x * 0.9 + zi * 0.55) * 0.5 + Math.sin(x * 0.35 - zi * 0.31 + 1.7) * 0.5;
          const valley = Math.pow(Math.abs(x) / 7, 1.8) * 2.6;
          let h = valley * (0.7 + 0.3 * noise) + 0.14 * noise;
          const dx = x - mwx, dz = zd - mzd;
          h += 1.1 * m.a * Math.exp(-(dx * dx + dz * dz) / 1.8);
          px[c] = cx + (x * f) / zd; py[c] = horizon + ((camY - h) * f) / zd;
        }
        // occlude everything behind this row
        ctx.beginPath(); ctx.moveTo(px[0], py[0]);
        for (let c = 1; c <= COLS; c++) ctx.lineTo(px[c], py[c]);
        ctx.lineTo(px[COLS], H + 10); ctx.lineTo(px[0], H + 10); ctx.closePath();
        ctx.fillStyle = BG; ctx.fill();

        const a = Math.max(0.08, Math.min(0.9, 1.1 - zd / 12));
        ctx.strokeStyle = `rgba(34,211,238,${a})`; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(px[0], py[0]);
        for (let c = 1; c <= COLS; c++) ctx.lineTo(px[c], py[c]);
        ctx.stroke();

        if (have) { // connectors to the farther row
          ctx.strokeStyle = `rgba(139,92,246,${a * 0.8})`;
          ctx.beginPath();
          for (let c = 0; c <= COLS; c++) { ctx.moveTo(qx[c], qy[c]); ctx.lineTo(px[c], py[c]); }
          ctx.stroke();
        }
        qx.set(px); qy.set(py); have = true;
      }
    };

    let raf = 0, last = performance.now(), t = 0;
    if (reduce) draw(3);
    else {
      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        if (!visible || document.hidden) { last = now; return; }
        t += Math.min((now - last) / 1000, 0.05); last = now;
        draw(t);
      };
      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, [reduce]);

  return <canvas ref={ref} className={`h-full w-full ${className}`} aria-hidden="true" />;
}
