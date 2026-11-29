import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Logo from "./Logo";
import Button from "../Buttons/Button";
import { NAV, EASE } from "../../lib/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      // active link = section whose top is nearest above 40% of the viewport
      let best = "home", bestTop = -Infinity;
      for (const n of NAV) {
        const el = document.getElementById(n.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= window.innerHeight * 0.4 && top > bestTop) { best = n.id; bestTop = top; }
      }
      setActive(best);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${scrolled ? "border-white/10 bg-ink/70 backdrop-blur-xl" : "border-transparent bg-transparent"}`}>
        <nav className="mx-auto flex h-16 max-w-[120rem] items-center justify-between px-6 md:h-20 md:px-12" aria-label="Main">
          <Logo />
          <ul className="hidden items-center gap-9 md:flex">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className={`group relative text-sm transition-colors ${active === n.id ? "text-white" : "text-white/60 hover:text-white"}`}>
                  {n.label}
                  <span className={`absolute -bottom-1 left-0 h-px w-full origin-left bg-cyan-300 transition-transform duration-500 ${active === n.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <div className="hidden md:block"><Button href="#contact" className="px-5! py-2.5!">Start a Project</Button></div>
            <button
              className="relative z-[60] flex size-11 flex-col items-center justify-center gap-[6px] md:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className={`h-px w-6 bg-white transition-transform duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
              <span className={`h-px w-6 bg-white transition-transform duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[55] flex flex-col justify-between bg-ink px-6 pb-10 pt-28 md:hidden"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="space-y-2">
              {NAV.map((n, i) => (
                <li key={n.id} className="overflow-hidden">
                  <motion.a
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    className="block font-display text-5xl font-bold"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.25 + i * 0.07, duration: 0.7, ease: EASE }}
                  >
                    {n.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <Button href="#contact" className="w-full" onClick={() => setOpen(false)}>Start a Project</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
