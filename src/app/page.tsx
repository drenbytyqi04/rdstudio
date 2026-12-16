import {
  Building2,
  Dumbbell,
  HardHat,
  Hotel,
  Landmark,
  Scissors,
  Shirt,
  Stethoscope,
  UtensilsCrossed,
} from "lucide-react";
import luanShot from "@/assets/work/luan-bajraktari-art.jpg";
import deutschShot from "@/assets/work/deutsch-kurs.jpg";
import dardiShot from "@/assets/work/dardi-boutique.jpg";
import bvSallajShot from "@/assets/work/bv-sallaj.jpg";
import ameliShot from "@/assets/work/amelim-klein.jpg";
import { BrowserMock } from "@/components/browser-mock";
import { PageMotion } from "@/components/motion/page-motion";
import { SiteShot } from "@/components/site-shot";
import { Faq } from "@/components/faq";
import { Logo } from "@/components/logo";
import { PillButton } from "@/components/pill-button";
import { SectionLabel } from "@/components/section-label";
import { SiteHeader } from "@/components/site-header";
import { cn } from "@/lib/utils";

const EMAIL = "rdstudio.ks@gmail.com";
// Fill these in to show them on the page; links left empty stay hidden.
const WHATSAPP = "https://wa.me/38349603270";
const PHONE = "+383 49 603 270";
const INSTAGRAM = "";
const LINKEDIN = "";
const BEHANCE = "";

const container = "mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8";

export default function Home() {
  return (
    <>
      <PageMotion />
      <SiteHeader />
      <main>
        <Hero />
        <Industries />
        <Services />
        <WhyUs />
        <Work />
        <Process />
        <FaqSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      {/* Green glow, drawn in CSS instead of a background video */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_78%_20%,rgba(30,140,40,0.85),transparent_70%),radial-gradient(45%_55%_at_20%_90%,rgba(18,95,30,0.7),transparent_70%),radial-gradient(35%_40%_at_95%_95%,rgba(133,238,0,0.35),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="[background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22160%22 height=%22160%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/></svg>')] absolute inset-0 -z-10 opacity-[0.18] mix-blend-overlay"
      />

      <div
        className={cn(
          container,
          "flex min-h-svh flex-col justify-between gap-16 pt-36 pb-10 lg:pt-40",
        )}
      >
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-start">
          <h1 data-split data-on-load className="text-hero font-semibold">
            Websites
            <br />
            that work.
          </h1>
          <div data-hero-item className="flex flex-col gap-8 lg:pt-4">
            <p className="max-w-md text-xl leading-snug font-medium text-pretty sm:text-2xl">
              We design and build websites for businesses that want to be found,
              trusted and contacted.{" "}
              <span className="text-white/50">
                Strategy, design, development and care, all from one studio in
                Prishtina.
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <span className="mr-2 text-sm font-semibold">Contact us:</span>
              {[
                ["Email", `mailto:${EMAIL}`],
                ["WhatsApp", WHATSAPP],
                ["Instagram", INSTAGRAM],
              ]
                .filter(([, href]) => href)
                .map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    className="rounded-full border border-white/15 bg-white/8 px-5 py-2.5 text-sm font-semibold backdrop-blur transition-colors hover:border-lime hover:bg-lime hover:text-ink"
                  >
                    {label}
                  </a>
                ))}
            </div>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div data-hero-item className="flex flex-col gap-7">
            <div>
              <p className="mb-3 text-sm font-semibold">We build:</p>
              <p className="max-w-xl text-lg text-white/60">
                Business websites / Online stores / Landing pages /
                <br className="hidden sm:block" /> Booking systems / Brand
                identities
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <PillButton href="#contact">Start a project</PillButton>
              <PillButton href="#work" variant="light">
                See our work
              </PillButton>
            </div>
          </div>

          <a
            data-hero-item
            href="#work"
            className="group block rounded-2xl border border-white/10 bg-white/6 p-3 backdrop-blur-md transition-colors hover:border-lime/60"
          >
            <span className="flex items-center justify-between px-2 pt-1 pb-3 text-sm font-semibold">
              (Selected work)
              <span className="text-white/50 transition-colors group-hover:text-lime">
                View all
              </span>
            </span>
            <SiteShot
              src={bvSallajShot}
              alt="Homepage of the BV-Sallaj flooring and interiors website"
              className="aspect-[16/8] transition-transform duration-500 group-hover:scale-[1.015]"
              sizes="(min-width: 1024px) 40vw, 90vw"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const industries = [
  { name: "Real estate", icon: Building2 },
  { name: "Fashion", icon: Shirt },
  { name: "Restaurants", icon: UtensilsCrossed },
  { name: "Clinics", icon: Stethoscope },
  { name: "Construction", icon: HardHat },
  { name: "Finance", icon: Landmark },
  { name: "Hotels", icon: Hotel },
  { name: "Salons", icon: Scissors },
  { name: "Gyms", icon: Dumbbell },
];

function Industries() {
  const cards = [...industries, ...industries];
  const step = 360 / cards.length;
  return (
    <section
      data-wheel
      className="relative overflow-hidden py-24 [--r:clamp(640px,80vw,1150px)] sm:py-32"
    >
      <div className={cn(container, "flex flex-col items-center text-center")}>
        <SectionLabel>Who we build for</SectionLabel>
        <h2
          data-split
          className="mt-6 max-w-4xl text-h2 font-semibold text-balance"
        >
          Websites for the businesses people visit every day.
        </h2>
      </div>

      <p className="sr-only">
        We build for {industries.map((i) => i.name.toLowerCase()).join(", ")}.
      </p>
      {/* Industry cards set around a large wheel that turns as you scroll */}
      <div aria-hidden="true" className="relative mt-8 h-[21rem] sm:h-[25rem]">
        <div
          data-wheel-track
          className="absolute top-[calc(var(--r)+10.5rem)] left-1/2 size-0 sm:top-[calc(var(--r)+12.5rem)]"
        >
          {cards.map(({ name, icon: Icon }, i) => (
            <div
              key={`${name}-${i}`}
              className={cn(
                "absolute -top-32 -left-24 flex h-64 w-48 flex-col items-center justify-between rounded-2xl p-6 shadow-[0_30px_60px_-30px_rgba(30,30,30,0.35)] sm:-top-36 sm:-left-28 sm:h-72 sm:w-56",
                i % 3 === 1
                  ? "bg-lime"
                  : i % 3 === 2
                    ? "bg-ink text-white"
                    : "bg-white",
              )}
              style={{
                transform: `rotate(${i * step}deg) translateY(calc(-1 * var(--r)))`,
              }}
            >
              <p className="text-xl font-semibold tracking-tight">{name}</p>
              <Icon strokeWidth={1.5} className="size-14" />
            </div>
          ))}
        </div>
      </div>

      <p
        data-highlight
        className={cn(
          container,
          "relative z-10 max-w-4xl text-center text-2xl leading-snug font-medium tracking-tight text-balance sm:text-[2rem]",
        )}
      >
        We have built websites for boutiques, builders, artists and teachers.
        Every business is different, but every customer wants the same thing: to
        find what they need quickly and get in touch.
      </p>

      <div data-fade className="mt-12 flex justify-center">
        <PillButton href="#contact">Start a project</PillButton>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const services = [
  {
    title: "Web design",
    text: "Clear structure, sharp copy and a look that fits your brand. You see every page designed before a line of code is written.",
    tags: ["UX & structure", "UI design", "Copywriting", "Prototypes"],
    shot: luanShot,
    shotAlt: "Portfolio website for artist Luan Bajraktari",
  },
  {
    title: "Development",
    text: "Fast, secure websites built to load in a blink on any phone, with an editor so your team can update content without us.",
    tags: ["Next.js", "Webflow", "CMS setup", "Integrations"],
    shot: deutschShot,
    shotAlt: "Sign-in screen of the Deutsch Kurs test platform",
  },
  {
    title: "Online stores",
    text: "Product pages that sell, simple checkout, and local payment and delivery options set up for customers in Kosovo and the region.",
    tags: ["E-commerce", "Payments", "Inventory", "Delivery"],
    shot: dardiShot,
    shotAlt: "Homepage of the Dardi Boutique website",
  },
  {
    title: "SEO & care",
    text: "We keep your site online, updated and found on Google, and send a short monthly report on visitors and enquiries.",
    tags: ["Hosting", "SEO", "Analytics", "Monthly updates"],
    shot: bvSallajShot,
    shotAlt: "Homepage of the BV-Sallaj website",
  },
];

function Services() {
  return (
    <section
      id="services"
      className="relative bg-ink py-24 text-white sm:py-32"
    >
      <div className={container}>
        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <SectionLabel>Our services</SectionLabel>
          <h2 data-split className="text-h2 font-semibold text-balance">
            Everything your website needs, from one studio.
          </h2>
        </div>

        <ol className="mt-16 flex flex-col gap-6">
          {services.map((s, i) => (
            <li
              key={s.title}
              className="rounded-3xl border border-white/10 bg-ink-2 p-4 sm:p-5 md:sticky"
              style={{ top: `${6.5 + i * 1.25}rem` }}
            >
              <div
                className={cn(
                  "grid gap-6 md:grid-cols-[1fr_1fr] md:gap-10",
                  i % 2 === 1 && "md:[&>*:first-child]:order-2",
                )}
              >
                <div className="flex flex-col justify-between gap-8 p-3 sm:p-4">
                  <div>
                    <p className="text-sm font-semibold text-white/50">
                      ({String(i + 1).padStart(2, "0")})
                    </p>
                    <h3 className="mt-5 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                      {s.title}
                    </h3>
                    <p className="mt-5 max-w-md text-white/65">{s.text}</p>
                  </div>
                  <ul className="flex flex-wrap gap-2 border-t border-white/10 pt-6">
                    {s.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="grid place-items-center rounded-2xl bg-[radial-gradient(circle_at_30%_20%,#2f3b2a,#1b1f1a)] p-6 sm:p-10">
                  <SiteShot
                    src={s.shot}
                    alt={s.shotAlt}
                    className="aspect-[16/10] w-full max-w-lg"
                  />
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div data-fade className="mt-16 flex justify-center">
          <PillButton href="#contact">Talk to us about your project</PillButton>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function WhyUs() {
  return (
    <section className="py-24 sm:py-32">
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel>Why RD Studio</SectionLabel>
            <h2
              data-split
              className="mt-6 max-w-3xl text-h2 font-semibold text-balance"
            >
              A small team that treats your website like our own.
            </h2>
          </div>
          <PillButton
            href="#process"
            variant="dark"
            className="self-start lg:self-auto"
          >
            How we work
          </PillButton>
        </div>

        <div className="mt-16 grid gap-4 lg:grid-cols-2">
          <div
            data-fade
            className="relative grid min-h-96 place-items-center overflow-hidden rounded-3xl bg-lime p-8 sm:p-12"
          >
            <BrowserMock
              title="RD Studio"
              theme={{
                bg: "#1e1e1e",
                ink: "#f3f8f4",
                accent: "#85ee00",
                panel: "#3a4a2a",
              }}
              className="aspect-[16/10] w-full max-w-xl -rotate-2"
            />
          </div>

          <div className="flex flex-col gap-4">
            <p
              data-fade="0.1"
              className="rounded-3xl bg-white p-8 text-2xl leading-snug font-medium tracking-tight text-pretty sm:text-3xl"
            >
              You work directly with the people designing and building your
              site.{" "}
              <span className="text-ink/45">
                No account managers, no handoffs, and a fixed price agreed
                before we start.
              </span>
            </p>
            <dl className="grid flex-1 gap-4 sm:grid-cols-2">
              {[
                ["3", "languages: Albanian, English and German", "bg-white"],
                [
                  "1",
                  "team from first sketch to launch day",
                  "bg-ink text-white",
                ],
                [
                  "24h",
                  "to reply to every message, on working days",
                  "bg-ink text-white",
                ],
                [
                  "90+",
                  "Google PageSpeed score we aim for on every site",
                  "bg-white",
                ],
              ].map(([n, label, tone], i) => (
                <div
                  data-fade={0.15 + i * 0.08}
                  key={label}
                  className={cn(
                    "flex min-h-44 flex-col justify-between gap-6 rounded-3xl p-7",
                    tone,
                  )}
                >
                  <dt className="sr-only">{label}</dt>
                  <dd
                    data-count
                    className="text-6xl font-semibold tracking-[-0.05em]"
                  >
                    {n}
                  </dd>
                  <dd className="max-w-[16rem] text-sm opacity-60">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const projects = [
  {
    client: "Dardi Boutique",
    industry: "Fashion",
    country: "Kosovo",
    title:
      "A boutique website for new collections, a gallery and the shop's story.",
    url: "dardi-boutique.netlify.app",
    shot: dardiShot,
  },
  {
    client: "BV-Sallaj",
    industry: "Flooring & interiors",
    country: "Germany",
    title: "A German company site that turns visitors into quote requests.",
    url: "bvsallaj-boden-innenausbau.netlify.app",
    shot: bvSallajShot,
  },
  {
    client: "Luan Bajraktari",
    industry: "Contemporary art",
    country: "Kosovo",
    title:
      "A quiet portfolio for an artist's paintings, sculpture and installations.",
    url: "luans-artspace.netlify.app",
    shot: luanShot,
  },
  {
    client: "Ameli M. Klein",
    industry: "Curator & writer",
    country: "Germany",
    title: "A calm, text-led website for a curator, writer and researcher.",
    url: "amelimklein.net",
    shot: ameliShot,
  },
  {
    client: "Deutsch Kurs",
    industry: "Education",
    country: "Online",
    title:
      "A members-only platform where registered students take German tests.",
    url: "german-course-dren.netlify.app",
    shot: deutschShot,
  },
];

function Work() {
  return (
    <section
      id="work"
      data-flyby
      className="relative scroll-mt-24 pb-24 sm:pb-32 md:motion-safe:h-svh md:motion-safe:overflow-hidden md:motion-safe:pb-0"
    >
      {/* On desktop the section pins and the cards fly across the heading. */}
      <div
        className={cn(
          container,
          "flex flex-col items-center gap-6 text-center md:motion-safe:absolute md:motion-safe:inset-0 md:motion-safe:justify-center",
        )}
      >
        <SectionLabel>Selected work</SectionLabel>
        <h2 data-split className="max-w-3xl text-h2 font-semibold text-balance">
          Recent websites, built to bring in customers.
        </h2>
        <div data-fade>
          <PillButton href="#contact">Start a project</PillButton>
        </div>
      </div>

      <ul
        data-flyby-track
        className="mx-auto mt-16 flex w-full max-w-[1440px] snap-x snap-mandatory scroll-px-4 [scrollbar-width:thin] gap-4 overflow-x-auto px-4 pb-4 max-md:[contain:paint] sm:scroll-px-6 sm:px-6 md:motion-safe:absolute md:motion-safe:top-1/2 md:motion-safe:left-0 md:motion-safe:z-10 md:motion-safe:mt-0 md:motion-safe:w-max md:motion-safe:max-w-none md:motion-safe:-translate-y-1/2 md:motion-safe:snap-none md:motion-safe:overflow-visible lg:scroll-px-8 lg:px-8"
      >
        {projects.map((p) => (
          <li
            key={p.client}
            className="flex w-[85vw] max-w-[26rem] shrink-0 snap-start flex-col justify-between gap-8 rounded-3xl bg-lime p-6"
          >
            <dl className="grid grid-cols-3 gap-3 text-sm">
              {[
                ["Client", p.client],
                ["Industry", p.industry],
                ["Country", p.country],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="font-semibold">({k})</dt>
                  <dd className="mt-1 text-ink/60">{v}</dd>
                </div>
              ))}
            </dl>
            <SiteShot
              src={p.shot}
              alt={`Homepage of the ${p.client} website`}
              url={p.url}
              className="aspect-[16/11]"
              sizes="(min-width: 640px) 26rem, 85vw"
            />
            <div className="flex items-end justify-between gap-4">
              <h3 className="text-2xl leading-tight font-semibold tracking-tight text-balance">
                {p.title}
              </h3>
              <a
                href={`https://${p.url}`}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-ink"
              >
                Visit site
                <span className="sr-only">
                  {" "}
                  for {p.client} (opens in a new tab)
                </span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const steps = [
  {
    title: "Plan",
    weeks: "Week 1",
    text: "We learn about your business, customers and goals, then agree on the pages, features, timeline and a fixed price.",
  },
  {
    title: "Design",
    weeks: "Weeks 2 to 3",
    text: "You see every page designed with real content and give feedback until it's right. Nothing is built before you approve it.",
  },
  {
    title: "Build & launch",
    weeks: "Weeks 4 to 6",
    text: "We build, test on phones and browsers, connect your domain and go live. Then we stay on to keep it fast, safe and up to date.",
  },
];

function Process() {
  return (
    <section id="process" className="scroll-mt-24 pb-24 sm:pb-32">
      <div className={container}>
        <SectionLabel>Our process</SectionLabel>
        <h2
          data-split
          className="mt-6 max-w-3xl text-h2 font-semibold text-balance"
        >
          From first call to launch in about six weeks.
        </h2>

        <ol data-deck className="mt-16 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="flex min-h-80 flex-col justify-between gap-10 rounded-3xl border border-line bg-white p-7"
            >
              <div className="flex items-center justify-between text-sm font-semibold">
                <span>(Step {String(i + 1).padStart(2, "0")})</span>
                <span className="rounded-full bg-mist px-3 py-1.5 text-ink/60">
                  {s.weeks}
                </span>
              </div>
              <div>
                <h3 className="text-3xl font-semibold tracking-[-0.04em]">
                  {s.title}
                </h3>
                <p className="mt-3 text-ink/60">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function FaqSection() {
  return (
    <section id="faq" className="bg-ink py-24 text-white sm:py-32">
      <div className={cn(container, "grid gap-12 lg:grid-cols-[1fr_1.6fr]")}>
        <div>
          <SectionLabel>FAQ</SectionLabel>
          <h2 data-split className="mt-6 text-h2 font-semibold text-balance">
            Questions we hear before every project.
          </h2>
        </div>
        <Faq />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-24 sm:py-36">
      <div className={cn(container, "flex flex-col items-center text-center")}>
        <SectionLabel>Get in touch</SectionLabel>
        <h2
          data-split
          className="mt-6 max-w-5xl text-hero font-semibold text-balance"
        >
          Tell us about your business.
        </h2>
        <p data-fade className="mt-8 max-w-xl text-lg text-ink/60">
          Send a few lines about what you do and what you need. We reply within
          one working day with questions, ideas and a rough price.
        </p>
        <div
          data-fade="0.15"
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          <PillButton href={`mailto:${EMAIL}`}>Email the studio</PillButton>
          {WHATSAPP && (
            <PillButton href={WHATSAPP} variant="dark">
              Message on WhatsApp
            </PillButton>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div
        className={cn(
          container,
          "grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]",
        )}
      >
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-xs text-white/55">
            Websites designed and built in Prishtina for businesses in Kosovo
            and beyond.
          </p>
        </div>
        {[
          {
            heading: "Pages",
            links: [
              ["Services", "#services"],
              ["Work", "#work"],
              ["Process", "#process"],
              ["FAQ", "#faq"],
            ],
          },
          {
            heading: "Social",
            links: [
              ["Instagram", INSTAGRAM],
              ["LinkedIn", LINKEDIN],
              ["Behance", BEHANCE],
            ],
          },
          {
            heading: "Contact",
            links: [
              [EMAIL, `mailto:${EMAIL}`],
              [`WhatsApp ${PHONE}`, WHATSAPP],
              ["Prishtina, Kosovo", null],
            ],
          },
        ]
          .map((col) => ({
            ...col,
            links: col.links.filter(([, href]) => href !== ""),
          }))
          .filter((col) => col.links.length > 0)
          .map((col) => (
            <div key={col.heading}>
              <p className="text-sm font-semibold text-white/45">
                ({col.heading})
              </p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        className="transition-colors hover:text-lime"
                      >
                        {label}
                      </a>
                    ) : (
                      <span className="text-white/70">{label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
      </div>
      <div
        className={cn(
          container,
          "flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-6 text-sm text-white/45",
        )}
      >
        <p>© 2026 RD Studio. All rights reserved.</p>
        <a href="#top" className="transition-colors hover:text-lime">
          Back to top
        </a>
      </div>
    </footer>
  );
}
