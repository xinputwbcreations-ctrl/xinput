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
          <p className="mt-4 max-w-xl text-white/55">
            A selection of digital experiences built for real organisations and businesses — from a welcoming institutional website to an e-commerce storefront in progress.
          </p>
        </Reveal>

        <div className="mt-20 space-y-28 md:space-y-40">
          {PROJECTS.map((p, i) => {
            const cover = p.screenshots[0];

            return (
              <article key={p.id} className="space-y-10 md:space-y-12">
                <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                  <motion.div
                    className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.8, ease: EASE }}
                  >
                    <motion.div
                      data-cursor
                      whileHover={{ scale: 1.015, rotateX: 1.5, rotateY: i % 2 ? 2 : -2 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      style={{ transformPerspective: 1200 }}
                      className="relative overflow-hidden rounded-lg border border-white/10 bg-char"
                    >
                      {cover ? (
                        <img
                          src={cover.src}
                          alt={cover.alt}
                          loading={i === 0 ? "eager" : "lazy"}
                          fetchPriority={i === 0 ? "high" : "auto"}
                          decoding="async"
                          draggable={false}
                          className="block aspect-[16/10] w-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex aspect-[16/10] items-center justify-center bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:36px_36px]">
                          <span className="text-sm text-white/45">Preview coming soon</span>
                        </div>
                      )}
                      <Spotlight size={360} />
                    </motion.div>
                    {cover && (
                      <p className="mt-3 text-sm text-white/45">
                        <span className="text-white/75">{cover.title}</span>
                        <span className="mx-2 text-white/20">/</span>
                        {cover.description}
                      </p>
                    )}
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
                        <a href={p.href} target="_blank" rel="noopener noreferrer" className="border-b border-cyan-300 pb-1 text-sm text-cyan-200 hover:text-white">
                          View live project
                        </a>
                      ) : (
                        <span className="text-sm text-white/35">Link available at launch</span>
                      )}
                    </div>
                  </Reveal>
                </div>

                {p.screenshots.length > 1 && (
                  <div className="border-t border-white/10 pt-8 md:pt-10">
                    <Reveal>
                      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                        <div>
                          <p className="text-xs uppercase tracking-[0.22em] text-cyan-200/70">Inside the project</p>
                          <h4 className="mt-2 font-display text-2xl font-semibold text-white md:text-3xl">A closer look</h4>
                        </div>
                        <p className="max-w-sm text-sm text-white/40">Explore the individual pages and the role each one plays.</p>
                      </div>
                    </Reveal>

                    <div className="grid gap-6 md:grid-cols-2">
                      {p.screenshots.slice(1).map((shot, shotIndex) => (
                        <motion.figure
                          key={shot.title}
                          initial={{ opacity: 0, y: 22 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.15 }}
                          transition={{ duration: 0.65, delay: shotIndex * 0.08, ease: EASE }}
                          className="group min-w-0"
                        >
                          <div className="overflow-hidden rounded-lg border border-white/10 bg-char">
                            <img
                              src={shot.src}
                              alt={shot.alt}
                              loading="lazy"
                              decoding="async"
                              draggable={false}
                              className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                            />
                          </div>
                          <figcaption className="mt-4">
                            <h5 className="font-display text-xl font-semibold text-white">{shot.title}</h5>
                            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/55">{shot.description}</p>
                          </figcaption>
                        </motion.figure>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
