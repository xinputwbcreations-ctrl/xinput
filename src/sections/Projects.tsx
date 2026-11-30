import { motion } from "motion/react";
import Reveal from "../components/Animations/Reveal";
import Spotlight from "../components/Animations/Spotlight";
import { PROJECTS, EASE, type Project } from "../lib/content";

function StatusLabel({ status }: { status: NonNullable<Project["status"]> }) {
  const done = status === "Completed";
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
      <i className={`size-1.5 rounded-full ${done ? "bg-cyan-300" : "bg-violet-400 motion-safe:animate-pulse"}`} />
      {status}
    </span>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">Selected projects</h2>
          <p className="mt-4 max-w-xl text-white/55">A selection of digital experiences built for real organisations and businesses — from a welcoming institutional website to an e-commerce storefront in progress.</p>
        </Reveal>

        <div className="mt-20 space-y-28 md:space-y-40">
          {PROJECTS.map((p, i) => (
            <article key={p.id} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <motion.div
                className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, ease: EASE }}
              >
                <motion.div
                  data-cursor
                  whileHover={{ scale: 1.02, rotateX: 2, rotateY: i % 2 ? 3 : -3 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  style={{ transformPerspective: 1200 }}
                  className="relative aspect-[4/3] min-h-[320px] overflow-hidden rounded-lg border border-white/10 bg-char md:min-h-[420px]"
                >
                  {p.image ? (
                    <>
                      <img
                        src={p.image}
                        alt={p.imageAlt ?? p.title}
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        draggable={false}
                        className="absolute inset-0 h-full w-full object-cover"
                        style={{ objectPosition: p.imagePosition ?? "top" }}
                      />
                      {p.secondaryImage && (
                        <img
                          src={p.secondaryImage}
                          alt={p.secondaryAlt ?? `${p.title} screenshot`}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className="absolute bottom-3 right-3 z-10 aspect-[16/10] w-[34%] rounded-md border border-white/20 object-cover shadow-[0_10px_40px_rgba(0,0,0,0.6)] md:bottom-4 md:right-4"
                          style={{ objectPosition: "top" }}
                        />
                      )}
                      {p.tertiaryImage && (
                        <img
                          src={p.tertiaryImage}
                          alt={p.tertiaryAlt ?? `${p.title} additional screenshot`}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className="absolute bottom-3 right-[calc(34%+1.25rem)] z-10 aspect-[16/10] w-[34%] rounded-md border border-white/20 object-cover shadow-[0_10px_40px_rgba(0,0,0,0.6)] md:bottom-4 md:right-[calc(34%+1.5rem)]"
                          style={{ objectPosition: "top" }}
                        />
                      )}
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
                        <i className="size-2.5 rounded-full bg-white/15" /><i className="size-2.5 rounded-full bg-white/15" /><i className="size-2.5 rounded-full bg-white/15" />
                      </div>
                      <div className="relative flex h-full items-center justify-center bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:36px_36px]">
                        <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_50%,rgba(59,130,246,0.18),transparent)]" />
                        <span className="relative text-sm text-white/45">Preview coming soon</span>
                      </div>
                    </>
                  )}
                  <Spotlight size={360} />
                </motion.div>
              </motion.div>

              <Reveal className="lg:col-span-5">
                <p className="font-display text-6xl font-extrabold text-white/10">{p.id}</p>
                {(p.status || p.category) && (
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    {p.status && <StatusLabel status={p.status} />}
                    {p.category && <span className="text-sm text-white/45">{p.category}</span>}
                  </div>
                )}
                <h3 className="mt-4 font-display text-3xl font-bold">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-white/60">{p.summary}</p>
                <p className="mt-6 text-sm text-white/45">
                  {p.stack.length ? p.stack.join(" · ") : "Tech stack to be added"}
                </p>
                <div className="mt-8">
                  {p.href ? (
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className="border-b border-cyan-300 pb-1 text-sm text-cyan-200 hover:text-white">View live project</a>
                  ) : (
                    <span className="text-sm text-white/35">Link available at launch</span>
                  )}
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
