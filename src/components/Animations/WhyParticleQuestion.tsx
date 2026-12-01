import { useEffect, useRef } from "react";

type Props = {
  activated: boolean;
  onActivate: () => void;
  reducedMotion: boolean;
};

type Particle = {
  x: number; y: number; baseX: number; baseY: number;
  vx: number; vy: number; size: number; alpha: number;
  color: string; phase: number;
};

const COLORS = ["#a5f3fc", "#22d3ee", "#38bdf8", "#3b82f6", "#8b5cf6"];
const SAMPLE_STEP = 4;

export default function WhyParticleQuestion({ activated, onActivate, reducedMotion }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activatedRef = useRef(activated);
  const callbackRef = useRef(onActivate);

  useEffect(() => { activatedRef.current = activated; }, [activated]);
  useEffect(() => { callbackRef.current = onActivate; }, [onActivate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;

    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5);
    let width = 1, height = 1, particles: Particle[] = [];
    let raf = 0, last = 0, elapsed = 0, scatterStart = 0;
    let visible = true, avgFrame = 16, frames = 0, stride = 1;
    let pointer = { x: -1000, y: -1000, active: false };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(220, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const mask = document.createElement("canvas");
      mask.width = Math.ceil(width);
      mask.height = Math.ceil(height);
      const mctx = mask.getContext("2d");
      if (!mctx) return;
      mctx.clearRect(0, 0, width, height);
      const lines = ["WHY DOES YOUR", "BUSINESS NEED A", "WEBSITE?"];
      const fontSize = Math.min(mobile ? 31 : 58, width / (mobile ? 10.8 : 12.2));
      const lineHeight = fontSize * 1.2;
      const startY = height / 2 - lineHeight;
      mctx.fillStyle = "#fff";
      mctx.textAlign = "center";
      mctx.textBaseline = "middle";
      mctx.font = `800 ${fontSize}px Arial, Helvetica, sans-serif`;
      lines.forEach((line, i) => mctx.fillText(line, width / 2, startY + i * lineHeight, width * 0.94));

      const pixels = mctx.getImageData(0, 0, mask.width, mask.height).data;
      const points: Array<[number, number]> = [];
      for (let y = 0; y < height; y += SAMPLE_STEP) {
        for (let x = 0; x < width; x += SAMPLE_STEP) {
          if (pixels[(Math.floor(y) * mask.width + Math.floor(x)) * 4 + 3] > 100) points.push([x, y]);
        }
      }

      const limit = mobile ? 1450 : 2800;
      const skip = Math.max(1, Math.ceil(points.length / limit));
      particles = [];
      for (let i = 0; i < points.length; i += skip) {
        const [x, y] = points[i];
        const jitter = (Math.random() - 0.5) * 1.2;
        particles.push({
          x: x + (reducedMotion ? 0 : (Math.random() - 0.5) * 16),
          y: y + (reducedMotion ? 0 : (Math.random() - 0.5) * 16),
          baseX: x + jitter, baseY: y + jitter, vx: 0, vy: 0,
          size: 0.75 + Math.random() * (mobile ? 0.8 : 1.2),
          alpha: 0.5 + Math.random() * 0.45,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      if (!activatedRef.current) build();
    });
    resizeObserver.observe(canvas);
    build();

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top, active: true };
    };
    const onLeave = () => { pointer.active = false; pointer.x = -1000; pointer.y = -1000; };
    const onVisibility = () => { visible = !document.hidden; last = performance.now(); };
    canvas.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerleave", onLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible || document.hidden) { last = now; return; }
      const dt = Math.min(34, now - (last || now));
      last = now;
      elapsed += dt / 1000;
      avgFrame = avgFrame * 0.94 + dt * 0.06;
      if (++frames % 90 === 0) {
        if (avgFrame > 23 && stride < 3) stride++;
        else if (avgFrame < 17 && stride > 1) stride--;
      }

      const scattering = activatedRef.current;
      if (scattering && !scatterStart) scatterStart = now;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += stride) {
        const p = particles[i];
        if (scattering) {
          const dx = p.baseX - width / 2;
          const dy = p.baseY - height / 2;
          const distance = Math.max(1, Math.hypot(dx, dy));
          const force = 0.5 + Math.min(1.8, (now - scatterStart) / 420);
          p.vx += (dx / distance) * force;
          p.vy += (dy / distance) * force;
          p.alpha *= 0.965;
        } else {
          const driftX = reducedMotion ? 0 : Math.sin(elapsed * 0.7 + p.phase) * 0.22;
          const driftY = reducedMotion ? 0 : Math.cos(elapsed * 0.65 + p.phase) * 0.22;
          let tx = p.baseX + driftX, ty = p.baseY + driftY;
          if (pointer.active && !coarse) {
            const dx = p.x - pointer.x, dy = p.y - pointer.y;
            const distance = Math.hypot(dx, dy);
            if (distance < 78 && distance > 0.1) {
              const push = ((78 - distance) / 78) * 8;
              tx += (dx / distance) * push;
              ty += (dy / distance) * push;
            }
          }
          p.vx = (p.vx + (tx - p.x) * 0.055) * 0.82;
          p.vy = (p.vy + (ty - p.y) * 0.055) * 0.82;
        }
        p.x += p.vx;
        p.y += p.vy;
        if (p.alpha <= 0.015) continue;
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
      ctx.globalAlpha = 1;

      // Stop the canvas loop after the dispersal has finished; the section no longer needs it.
      if (scattering && now - scatterStart > 1450) {
        cancelAnimationFrame(raf);
        return;
      }
    };

    if (!reducedMotion) raf = requestAnimationFrame(draw);
    else {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.baseX, p.baseY, p.size, p.size);
      }
      ctx.globalAlpha = 1;
    }

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reducedMotion]);

  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <div className="relative h-[270px] overflow-hidden sm:h-[340px] md:h-[410px]">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full transition-opacity ${reducedMotion ? "duration-0" : "duration-700"} ${activated ? "opacity-0" : "opacity-100"}`}
        />
        {!activated && (
          <button
            type="button"
            onClick={onActivate}
            aria-label="Explore why your business needs a website"
            className="absolute inset-0 z-10 flex min-h-12 w-full cursor-pointer items-end justify-center pb-5 text-center text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45 transition-colors hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-inset sm:pb-7 sm:text-xs"
          >
            <span className="rounded-full border border-white/10 bg-black/20 px-4 py-2 backdrop-blur-sm">
              Tap or click anywhere to discover <span className="text-cyan-300">↗</span>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
