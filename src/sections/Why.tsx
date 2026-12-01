import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight, Building2, Globe2, HeartHandshake, Rocket, ShoppingBag,
  Store, Users, Wrench, GraduationCap, Car, Sprout, Palette, Truck,
  Stethoscope, BriefcaseBusiness, ChartNoAxesCombined, MousePointer2,
} from "lucide-react";
import WhyParticleQuestion from "../components/Animations/WhyParticleQuestion";

const categories = [
  { icon: Store, title: "Small & local businesses", text: "Grocery shops, boutiques, salons, bakeries, cafés, tailors, repair shops and neighbourhood stores." },
  { icon: ShoppingBag, title: "Retail & e-commerce", text: "Clothing brands, jewellery, electronics, wholesalers, D2C brands and online retailers." },
  { icon: Building2, title: "Manufacturers & suppliers", text: "Food producers, textile units, factories, distributors, exporters and industrial suppliers." },
  { icon: BriefcaseBusiness, title: "Professional services", text: "Consultants, accountants, lawyers, architects, agencies, freelancers and independent specialists." },
  { icon: Rocket, title: "Startups & technology", text: "New ventures, SaaS products, software companies, app businesses and growing teams." },
  { icon: GraduationCap, title: "Education & training", text: "Schools, colleges, tuition centres, coaching institutes, tutors and online educators." },
  { icon: Stethoscope, title: "Healthcare & wellness", text: "Clinics, hospitals, dentists, diagnostic centres, fitness studios and wellness providers." },
  { icon: ChartNoAxesCombined, title: "Property & construction", text: "Builders, real-estate firms, property dealers, contractors and interior designers." },
  { icon: Car, title: "Automotive businesses", text: "Car and bike dealerships, garages, detailing studios and spare-parts sellers." },
  { icon: Palette, title: "Creative & personal brands", text: "Artists, creators, photographers, designers, production houses and portfolios." },
  { icon: Truck, title: "Logistics & transport", text: "Transport companies, courier services, packers and movers, and fleet operators." },
  { icon: Sprout, title: "Agriculture & rural enterprises", text: "Farmers, nurseries, organic producers, agricultural suppliers and food cooperatives." },
  { icon: HeartHandshake, title: "Organisations & communities", text: "NGOs, charities, trusts, foundations, clubs and community initiatives." },
  { icon: Wrench, title: "Home & local services", text: "Electricians, plumbers, cleaning, pest control and maintenance providers." },
  { icon: Globe2, title: "Travel & hospitality", text: "Travel agencies, tour operators, hotels, resorts, event planners and experiences." },
  { icon: Users, title: "Growing enterprises", text: "Established small, medium and large companies looking to strengthen their digital presence." },
];

const benefits = [
  ["01", "Be easier to discover", "Give people a place to find your business, understand what you offer and take the next step when they search online."],
  ["02", "Build trust before the first call", "Show your story, products, services, work, credentials and customer feedback in one organised place."],
  ["03", "Turn interest into enquiries", "Make it simple to call, message, request a quote, book an appointment or send an enquiry."],
  ["04", "Keep your doors open online", "Your website can introduce your business and answer common questions even outside your working hours."],
  ["05", "Reach beyond your neighbourhood", "Present your products and services to people outside your immediate area, and support online sales when you are ready."],
  ["06", "Own your digital home", "Build a central destination for your brand instead of relying entirely on third-party platforms."],
];

const stats = [
  { value: 80, text: "of Indian digital consumers begin searching for a new product online.", source: "Google, Temasek & Bain — India e-Conomy Report 2023" },
  { value: 69, text: "prefer digital communication for customer support.", source: "Google, Temasek & Bain — India e-Conomy Report 2023" },
  { value: 66, text: "frequently or almost always use smartphones for pre-purchase research.", source: "PwC — India Consumer Insights Pulse Survey, June 2023" },
];

export default function Why() {
  const [started, setStarted] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!started) {
      setRevealed(false);
      return;
    }
    if (reduceMotion) {
      setRevealed(true);
      return;
    }
    const timer = window.setTimeout(() => setRevealed(true), 720);
    return () => window.clearTimeout(timer);
  }, [started, reduceMotion]);

  return (
    <section id="why" className="relative isolate overflow-hidden py-24 md:py-36">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_8%,rgba(34,211,238,0.075),transparent_55%)]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <div className="mb-4 flex items-center justify-center gap-3 text-[10px] font-semibold uppercase tracking-[0.32em] text-cyan-300/75">
            <span className="h-px w-8 bg-cyan-300/40" /> A question worth asking <span className="h-px w-8 bg-cyan-300/40" />
          </div>
          <WhyParticleQuestion activated={started} onActivate={() => setStarted(true)} reducedMotion={Boolean(reduceMotion)} />
          <AnimatePresence>
            {revealed && (
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 text-center"
              >
                <p className="text-sm leading-7 text-white/60 sm:text-base">
                  Because your next customer should be able to find you, understand you and choose you — wherever they are.
                </p>
                <a href="#why-answer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300 hover:text-white">
                  Explore the answer <ArrowRight size={14} />
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {revealed && (
            <motion.div
              id="why-answer"
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mt-20 md:mt-28"
            >
              <header className="mx-auto max-w-3xl text-center">
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-cyan-300/70">From the smallest idea to the largest enterprise</p>
                <h3 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">Every business has a reason to be online.</h3>
                <p className="mt-5 text-sm leading-7 text-white/55 sm:text-base">
                  Whether you are just starting out, running a local shop, supplying other businesses or leading an established company, your website can become the place where people discover what makes you worth choosing.
                </p>
              </header>

              <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {categories.map(({ icon: Icon, title, text }, index) => (
                  <motion.article
                    key={title}
                    initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: reduceMotion ? 0 : (index % 4) * 0.055 }}
                    className="group relative overflow-hidden rounded-xl border border-white/[0.09] bg-white/[0.025] p-5 transition-colors duration-300 hover:border-cyan-300/30 hover:bg-cyan-300/[0.035] sm:p-6"
                  >
                    <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-cyan-300/[0.045] blur-2xl" />
                    <div className="relative">
                      <Icon className="size-5 text-cyan-300/90 transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.5} />
                      <h4 className="mt-6 font-display text-base font-semibold text-white">{title}</h4>
                      <p className="mt-2 text-sm leading-6 text-white/50">{text}</p>
                    </div>
                  </motion.article>
                ))}
              </div>

              <div className="mt-24 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-cyan-300/70">What changes with a website?</p>
                  <h3 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">More than a digital business card.</h3>
                  <p className="mt-5 text-sm leading-7 text-white/55">
                    A thoughtfully built website gives your business a place to explain, demonstrate, connect and grow. The right features depend on what your business actually needs.
                  </p>
                  <div className="mt-7 flex items-center gap-3 text-xs text-white/40">
                    <MousePointer2 size={15} className="text-cyan-300" /> Built around your customers, not just your company.
                  </div>
                </div>
                <div className="divide-y divide-white/[0.09] border-y border-white/[0.09]">
                  {benefits.map(([number, title, text], index) => (
                    <motion.article
                      key={number}
                      initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                      whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.04 }}
                      className="grid grid-cols-[38px_1fr] gap-4 py-6 sm:grid-cols-[48px_1fr] sm:gap-5 sm:py-7"
                    >
                      <span className="pt-1 font-mono text-xs text-cyan-300/65">{number}</span>
                      <div>
                        <h4 className="font-display text-lg font-semibold text-white">{title}</h4>
                        <p className="mt-2 max-w-xl text-sm leading-6 text-white/50">{text}</p>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>

              <div className="mt-24 rounded-2xl border border-cyan-300/15 bg-[linear-gradient(135deg,rgba(34,211,238,0.075),rgba(59,130,246,0.025)_55%,rgba(255,255,255,0.015))] p-6 sm:p-9 md:p-12">
                <div className="max-w-2xl">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-cyan-300/75">The customer is already online</p>
                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">The numbers tell a story.</h3>
                  <p className="mt-3 text-sm leading-6 text-white/50">Indian consumer research shows how much discovery and customer interaction already happen digitally.</p>
                </div>
                <div className="mt-9 grid gap-8 md:grid-cols-3 md:gap-7">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.value}
                      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.07 }}
                    >
                      <div className="font-display text-5xl font-bold tracking-tight text-cyan-300 sm:text-6xl">{stat.value}<span className="text-2xl">%</span></div>
                      <p className="mt-4 min-h-[72px] text-sm leading-6 text-white/75">{stat.text}</p>
                      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={reduceMotion ? { width: `${stat.value}%` } : { width: 0 }}
                          whileInView={{ width: `${stat.value}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: reduceMotion ? 0 : 0.9, delay: reduceMotion ? 0 : 0.12 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-blue-500"
                        />
                      </div>
                      <p className="mt-3 text-[10px] leading-5 text-white/35">{stat.source}</p>
                    </motion.div>
                  ))}
                </div>
                <p className="mt-8 border-t border-white/10 pt-5 text-[11px] leading-5 text-white/35">
                  These are separate survey findings measuring different behaviours, not portions of one total. They describe consumer behaviour and do not guarantee results for an individual website.
                </p>
              </div>

              <div className="relative mt-20 overflow-hidden rounded-2xl border border-white/10 bg-[#0b111b] px-6 py-12 text-center sm:px-10 sm:py-16">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(34,211,238,0.12),transparent_60%)]" />
                <div className="relative mx-auto max-w-2xl">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-cyan-300/75">Your business deserves to be found</p>
                  <h3 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Don't let your next customer be the one who couldn't find you.</h3>
                  <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/55">From your first website to a custom digital platform, let's build an online experience that moves your business forward.</p>
                  <a href="#contact" className="group mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-cyan-200/30 bg-cyan-300 px-7 py-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-4 focus-visible:ring-offset-[#0b111b]">
                    Let's build your website <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>

              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => {
                    setStarted(false);
                    document.getElementById("why")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
                  }}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-xs text-white/40 transition-colors hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  Start over
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
