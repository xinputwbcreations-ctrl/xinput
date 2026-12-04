import { useEffect } from "react";
import { motion } from "motion/react";
import { ArrowDownRight, ArrowLeft, ArrowRight, Check, Code2, ShoppingBag, Store, PanelsTopLeft, UserRound } from "lucide-react";

export type ServicePageData = {
  path: string;
  title: string;
  eyebrow: string;
  headline: string;
  accent: string;
  description: string;
  audience: string[];
  outcomes: string[];
  process: string[];
  faqs: { question: string; answer: string }[];
  icon: typeof Code2;
};

export const SERVICE_PAGES: ServicePageData[] = [
  {
    path: "/website-development-chennai",
    title: "Website Design & Development in Chennai | Xinput Studio",
    eyebrow: "Website development · Chennai",
    headline: "A website that makes your business feel ready for its next chapter.",
    accent: "#69E6FF",
    description: "Xinput Studio designs and develops responsive, purposeful websites for Chennai businesses—from independent ventures and local shops to growing teams that need a stronger digital presence.",
    audience: ["Small and local businesses", "Startups and growing teams", "Professional service providers", "Established companies refreshing their website"],
    outcomes: ["A clear first impression of your business", "A mobile-friendly experience across screen sizes", "Useful service, portfolio and enquiry sections", "A foundation that can grow with your business"],
    process: ["Understand your business, audience and goals", "Plan the content and page structure", "Design and build the responsive experience", "Review together, refine and launch"],
    faqs: [
      { question: "Do you work with small businesses?", answer: "Yes. The project scope is shaped around the business, its goals and the features it actually needs." },
      { question: "Can you redesign an existing website?", answer: "Yes. We can review the current experience and plan a redesign around clearer content, usability and visual consistency." },
      { question: "Will the website work on phones?", answer: "Responsive layouts are part of the build, with attention to mobile navigation, readable content and touch interactions." },
    ],
    icon: Code2,
  },
  {
    path: "/ecommerce-website-development",
    title: "E-commerce Website Development | Xinput Studio",
    eyebrow: "Online stores · E-commerce",
    headline: "Turn your product catalogue into a shopping experience people can trust.",
    accent: "#C5A7FF",
    description: "A considered online store helps customers discover products, understand what they are buying and move through a clear path to checkout. Xinput builds e-commerce experiences around your catalogue and operating needs.",
    audience: ["Product and lifestyle brands", "Food and speciality makers", "Retailers moving online", "Small brands ready to expand their reach"],
    outcomes: ["Organised product and category pages", "A consistent mobile shopping experience", "Clear product information and calls to action", "A planned path for cart, checkout and order workflows"],
    process: ["Map products, categories and customer journeys", "Define store features and integrations", "Build and test the shopping experience", "Prepare content and launch checks"],
    faqs: [
      { question: "Can you build a store with online payments?", answer: "Payment integration can be included after selecting a suitable provider and confirming its fees, eligibility and technical requirements." },
      { question: "Can I manage products myself?", answer: "Product management options depend on the chosen platform and scope. We'll define the practical editing workflow before development." },
      { question: "Are payment gateway fees included in website pricing?", answer: "Provider transaction or subscription fees are separate from development costs and depend on the payment provider." },
    ],
    icon: ShoppingBag,
  },
  {
    path: "/business-website-design",
    title: "Business Website Design for Small & Growing Businesses | Xinput",
    eyebrow: "Business websites",
    headline: "Make it easier for customers to understand, trust and contact your business.",
    accent: "#91F0C5",
    description: "Your website should explain what you do, who you help and what someone should do next. We create business websites with purposeful content, thoughtful design and clear enquiry paths.",
    audience: ["Local shops and service businesses", "Consultants and professionals", "Manufacturers and suppliers", "New ventures building credibility"],
    outcomes: ["A professional home for your brand online", "Services and differentiators explained clearly", "Contact and enquiry paths that are easy to find", "A website you can share beyond social media"],
    process: ["Clarify your offer and customer questions", "Arrange pages around visitor intent", "Design and develop the experience", "Check content, links and mobile usability"],
    faqs: [
      { question: "Does my business need a website if I use Instagram?", answer: "Social media is useful for discovery, while a website gives you a dedicated place to present services, details and enquiries under your own domain." },
      { question: "Can the website show my products without selling online?", answer: "Yes. A catalogue or product showcase can present items and invite enquiries without requiring a full checkout system." },
      { question: "Can you help with domain and deployment?", answer: "We can guide domain setup and deployment as part of the agreed project scope." },
    ],
    icon: Store,
  },
  {
    path: "/landing-page-development",
    title: "Landing Page Design & Development | Xinput Studio",
    eyebrow: "Campaign and conversion pages",
    headline: "One focused page. One clear message. One next step.",
    accent: "#FFB8A5",
    description: "A landing page gives a campaign, launch, event or offer a focused destination—with concise messaging, relevant proof and a clear action.",
    audience: ["Product and service launches", "Lead-generation campaigns", "Events and registrations", "Ads and promotional campaigns"],
    outcomes: ["A message built around one audience", "A focused structure without unnecessary distractions", "Prominent enquiry or signup action", "Responsive design for campaign traffic"],
    process: ["Define the campaign and desired action", "Shape the message and content hierarchy", "Design and build the page", "Review links, forms and mobile performance"],
    faqs: [
      { question: "Can a landing page connect to my existing website?", answer: "Yes. It can live as a page within an existing site or be deployed as a standalone campaign destination, depending on your setup." },
      { question: "Can you add a lead form?", answer: "Yes. Form fields and submission handling can be planned according to the campaign and privacy requirements." },
      { question: "Is a landing page suitable for every business?", answer: "It works best when you have a specific offer, audience or action. A broader business may benefit more from a complete website." },
    ],
    icon: PanelsTopLeft,
  },
  {
    path: "/portfolio-website-development",
    title: "Portfolio Website Design & Development | Xinput Studio",
    eyebrow: "Personal and creative portfolios",
    headline: "Give your work a home that feels as considered as the work itself.",
    accent: "#FFD77A",
    description: "A portfolio website brings selected projects, your story and contact details together in a shareable space designed around your creative identity.",
    audience: ["Designers and developers", "Photographers and filmmakers", "Artists and independent creators", "Students and early-career professionals"],
    outcomes: ["A curated presentation of selected work", "Project context instead of images alone", "A distinct visual identity and responsive layout", "A direct way for collaborators or clients to reach you"],
    process: ["Select the work and audience to feature", "Plan project stories and navigation", "Design a visual system for the portfolio", "Build, review and publish"],
    faqs: [
      { question: "Can I add projects later?", answer: "Yes. We can plan a project structure that supports future additions within the agreed implementation." },
      { question: "Can the portfolio include video or galleries?", answer: "Yes. Media presentation can be designed around your work, while keeping loading and mobile usability in mind." },
      { question: "Can I use my own domain?", answer: "Yes. A custom domain can be connected during deployment or as a later update." },
    ],
    icon: UserRound,
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ServiceLandingPage({ page }: { page: ServicePageData }) {
  useEffect(() => {
    document.title = page.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", page.description);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `https://www.xinputstudio.com${page.path}`;

    const setMeta = (property: string, content: string) => {
      let meta = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("property", property);
        document.head.appendChild(meta);
      }
      meta.content = content;
    };
    setMeta("og:title", page.title);
    setMeta("og:description", page.description);
    setMeta("og:url", canonical.href);
  }, [page]);

  const Icon = page.icon;

  return (
    <main className="min-h-screen overflow-hidden">
      <section className="relative px-6 pb-20 pt-32 md:pb-32 md:pt-44">
        <div className="pointer-events-none absolute left-1/2 top-24 size-[min(75vw,680px)] -translate-x-1/2 rounded-full blur-[120px] opacity-[0.09]" style={{ background: page.accent }} />
        <div className="relative mx-auto max-w-7xl">
          <a href="/" className="inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-white"><ArrowLeft size={16}/> Back to Xinput Studio</a>
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }} className="mt-14 max-w-5xl">
            <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: page.accent }}><Icon size={17}/>{page.eyebrow}</p>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl lg:text-7xl">{page.headline}</h1>
            <p className="mt-8 max-w-2xl text-base leading-8 text-white/60 md:text-lg">{page.description}</p>
            <a href="/#contact" className="mt-9 inline-flex items-center gap-3 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold transition hover:border-white/40 hover:bg-white/5">Discuss your website <ArrowDownRight size={17}/></a>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02] px-6 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Who this is for</p>
            <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl">Built around the business—not a template pitch.</h2>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {page.audience.map((item) => <li key={item} className="flex gap-3 rounded-xl border border-white/10 p-4 text-sm text-white/75"><span style={{ color: page.accent }}><Check size={17}/></span>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">What it helps you do</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-bold md:text-5xl">A useful digital presence, with a purpose.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {page.outcomes.map((item, i) => <motion.div key={item} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: i * 0.06, ease: EASE }} className="rounded-2xl border border-white/10 p-6 md:p-8"><span className="text-xs" style={{ color: page.accent }}>0{i + 1}</span><p className="mt-4 text-lg text-white/80">{item}</p></motion.div>)}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02] px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">The approach</p>
          <h2 className="mt-4 font-display text-3xl font-bold md:text-5xl">From first conversation to launch.</h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {page.process.map((item, i) => <li key={item} className="border-t border-white/15 pt-5"><span className="text-sm" style={{ color: page.accent }}>STEP 0{i + 1}</span><p className="mt-4 text-base leading-7 text-white/75">{item}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">Questions</p>
          <h2 className="mt-4 font-display text-3xl font-bold md:text-5xl">Before we get started.</h2>
          <div className="mt-8 divide-y divide-white/10">
            {page.faqs.map((faq) => <details key={faq.question} className="group py-5"><summary className="cursor-pointer list-none pr-6 text-base font-semibold text-white/85 marker:hidden">{faq.question}<span className="float-right text-white/45 transition group-open:rotate-45">+</span></summary><p className="mt-4 max-w-3xl leading-7 text-white/60">{faq.answer}</p></details>)}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl rounded-3xl border border-white/10 p-8 md:p-14">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">Xinput Studio · Chennai and beyond</p>
          <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold md:text-5xl">Your business has a story. Let's give it a better place to live online.</h2>
          <a href="/#contact" className="mt-8 inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-semibold text-black" style={{ background: page.accent }}>Start a conversation <ArrowRight size={17}/></a>
        </div>
      </section>
    </main>
  );
}
