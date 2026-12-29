import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import CtaSection from "@/components/CtaSection";
import PageHero from "@/components/PageHero";
import CountUp from "@/components/CountUp";
import { getBlocks, getSettings, type Block } from "@/lib/queries";
import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";

const WHAT_WE_DO = [
  {
    title: "Project Planning & Execution",
    body: "We undertake site surveys, CAD drawings, technical planning, equipment selection, supply, installation and commissioning of complete fountain systems.",
  },
  {
    title: "Technical Services",
    body: "Our team carries out site assessments and develops technical layouts based on architectural requirements, site conditions and project specifications.",
  },
  {
    title: "In-House Manufacturing",
    body: "We manufacture and assemble fountain equipment in-house, with dedicated technicians handling fabrication, electrical integration and system assembly.",
  },
  {
    title: "Materials & Components",
    body: "We use carefully selected, high-grade materials, fittings, pumps, nozzles and lighting systems, chosen according to project specifications and operating requirements to ensure durability, performance and long-term reliability.",
  },
];

export const metadata: Metadata = { title: "About Us | Marvel Fountains" };

function CheckList({ title, items }: { title: string; items: Block[] }) {
  return (
    <Reveal className="rounded-2xl border border-line bg-paper p-8 max-md:rounded-none max-md:border-0 max-md:bg-transparent max-md:p-0 max-md:py-6">
      <h3 className="mb-6 text-[22px] font-bold font-serif text-ink max-md:mb-8 max-md:text-[34px] max-md:leading-[1.05] max-md:tracking-[-0.03em]">{title}</h3>
      <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 max-md:gap-y-4">
        {items.map((d) => (
          <li key={d.title} className="flex gap-3 text-[15px] font-light text-muted max-md:text-[16px] max-md:font-normal max-md:leading-snug max-md:text-ink">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold max-md:hidden" />
            <ChevronRight size={24} strokeWidth={3.5} className="-ml-1 shrink-0 text-cyan md:hidden" />
            {d.title}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

type Point = { title: string; body: string };

const WHY_A: Point[] = [
  {
    title: "Technical Planning & Design Development",
    body: "We assess site conditions, architectural requirements and project specifications, preparing CAD drawings and technical layouts for accurate planning and execution.",
  },
  {
    title: "In-House Manufacturing & Component Assembly",
    body: "We manufacture and assemble fountain equipment and components in-house, including fabrication and electrical integration, maintaining control over production and assembly.",
  },
  {
    title: "End-to-End Project Execution",
    body: "We undertake complete fountain projects, covering site evaluation, technical planning, equipment selection, manufacturing, supply, installation, testing and commissioning.",
  },
];

const WHY_B: Point[] = [
  {
    title: "Experience Across Diverse Sectors",
    body: "Since 1998, we have undertaken fountain projects across residential, hospitality, commercial and public-sector developments, catering to different project scales, designs and site requirements.",
  },
  {
    title: "Skilled Technical & Execution Team",
    body: "Our team includes technicians, fabricators, electricians and installation specialists, bringing together the practical skills required for equipment assembly, electrical work and on-site execution.",
  },
  {
    title: "System Commissioning & Ongoing Support",
    body: "We carry out system testing and commissioning before project handover, followed by servicing, maintenance and technical support to help ensure reliable fountain operation.",
  },
];

function StrengthList({ items, start }: { items: Point[]; start: number }) {
  return (
    <div className="space-y-10">
      {items.map((s, i) => (
        <Reveal key={s.title} variant="fade-up" delay={i * 0.12} className="group border-l-2 border-line pl-6 transition-colors hover:border-gold">
          <h3 className="mb-3 text-[24px] font-bold font-serif leading-snug text-ink transition-colors group-hover:text-gold-ink max-md:text-[21px]">
            <span className="mr-2 text-gold-ink">{start + i}.</span>
            {s.title}
          </h3>
          <p className="text-[17px] font-light leading-[1.7] text-muted max-md:text-[16px]">{s.body}</p>
        </Reveal>
      ))}
    </div>
  );
}

export default async function AboutPage() {
  const [stats, process, designs, services, missionVision, settings] = await Promise.all([
    getBlocks("about_stats"),
    getBlocks("about_process"),
    getBlocks("about_designs"),
    getBlocks("about_services"),
    getBlocks("home_mission"),
    getSettings(),
  ]);

  return (
    <>
      <Header title="About Us" />
      <PageHero
        tall
        bright
        image={settings.hero_image_about ?? ""}
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        title={
          <>
            Where Vision Flows
            <br className="max-md:hidden" /> into Reality.{" "}
            <span className="italic text-gold">Since 1998.</span>
          </>
        }
      />

      {/* Statement */}
      <section data-sec="about-intro" className="px-7 max-md:px-4 pt-28 pb-16 max-md:pt-20 max-md:pb-12">
        <Reveal className="mx-auto max-w-[980px] text-center max-md:text-left">
          <h2 className="mb-6 text-[clamp(30px,4vw,46px)] font-bold font-serif leading-[1.15] text-ink max-md:text-[34px] max-md:tracking-[-0.03em]">
            Experience. Expertise. <span className="italic text-gold-ink">Excellence.</span>
          </h2>
          <p className="text-[clamp(17px,1.6vw,21px)] font-light leading-[1.7] text-muted max-md:text-[17px] max-md:font-normal">
            Since 1998, Marvel Fountains has been delivering fountain projects across residential, hospitality,
            commercial and public developments. Our portfolio ranges from private properties to large-scale
            installations and landmark projects. With in-house manufacturing, technical planning and a skilled
            execution team, we bring every project from concept to completion with precision and attention to detail.
          </p>
        </Reveal>
      </section>

      {/* What we do: 4 cards */}
      <section data-sec="about-story" className="px-7 max-md:px-4 pb-28 max-md:pb-20">
        <div className="mx-auto grid max-w-[1240px] gap-6 md:grid-cols-2">
          {WHAT_WE_DO.map((c, i) => (
            <Reveal key={c.title} delay={(i % 2) * 0.1} className="rounded-2xl border border-line bg-paper p-9 max-md:p-6">
              <div className="mb-4 flex items-baseline gap-3">
                <span className="font-serif text-[28px] font-bold leading-none text-gold-ink">0{i + 1}</span>
                <h3 className="text-[20px] font-bold uppercase tracking-[1.5px] text-ink max-md:text-[18px]">{c.title}</h3>
              </div>
              <p className="text-[18px] font-light leading-[1.7] text-muted max-md:text-[17px]">{c.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section data-sec="about-stats" className="bg-sand px-7 max-md:px-4 py-20">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 sm:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.12} className="text-center sm:border-l sm:border-line sm:first:border-l-0">
              <CountUp
                to={parseInt(s.value, 10) || 0}
                suffix={s.value.replace(/^\d+/, "")}
                className="block font-serif text-[clamp(52px,6vw,80px)] font-bold leading-none text-ink"
              />
              <span className="mt-3 block text-xs font-semibold uppercase tracking-[3px] text-muted">{s.title}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* What makes us good */}
      <section data-sec="about-why" className="px-7 max-md:px-4 py-28 max-md:py-20">
        <div className="mx-auto max-w-[1240px]">
          <Reveal className="mx-auto mb-20 max-w-[900px] text-center max-md:mb-12 max-md:text-left">
            <div className="flex items-center justify-center max-md:justify-start gap-3.5 mb-4.5 text-gold-ink text-xs font-semibold tracking-[3px] uppercase before:content-[''] before:w-8.5 before:h-px before:bg-gold">
              Why Marvel
            </div>
            <h2 className="text-[clamp(28px,4vw,42px)] max-md:text-[44px] max-md:leading-[1.02] max-md:tracking-[-0.035em] font-bold text-ink font-serif">
              Experience, Expertise &amp;{" "}
              <span className="italic text-gold-ink">Complete Fountain Solutions.</span>
            </h2>
          </Reveal>

          <div className="mb-24 grid grid-cols-1 items-center gap-14 lg:grid-cols-2 max-md:mb-16">
            <Reveal variant="fade-left">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl before:absolute before:inset-0 before:z-[1] before:rounded-2xl before:border before:border-gold/30">
                <video
                  className="h-full w-full object-cover"
                  src={settings.about_video}
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              </div>
              <p className="mt-4 text-[13px] text-muted">
                <strong className="text-ink">Our work in action</strong> — see more in our{" "}
                <Link href="/gallery" className="text-gold-ink hover:text-cyan transition-colors">
                  gallery
                </Link>
                .
              </p>
            </Reveal>
            <StrengthList items={WHY_A} start={1} />
          </div>

          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
            <Reveal variant="fade-right" className="lg:order-2">
              <div className="relative mx-auto aspect-[4/5] max-w-[440px] overflow-hidden rounded-2xl">
                <Image
                  src={settings.about_image ?? ""}
                  alt="Marvel Fountains at work"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[1600ms] hover:scale-[1.05]"
                />
              </div>
            </Reveal>
            <StrengthList items={WHY_B} start={4} />
          </div>
        </div>
      </section>

      {/* Process timeline */}
      <section data-sec="about-process" className="bg-navy-light px-7 max-md:px-4 py-28 max-md:py-20">
        <div className="mx-auto max-w-[1240px]">
          <Reveal className="mb-16 max-w-[640px]">
            <div className="flex items-center gap-3.5 mb-4.5 text-gold-ink text-xs font-semibold tracking-[3px] uppercase before:content-[''] before:w-8.5 before:h-px before:bg-gold">
              How We Work
            </div>
            <h2 className="text-[clamp(28px,4vw,42px)] max-md:text-[44px] max-md:leading-[1.02] max-md:tracking-[-0.035em] font-bold text-ink font-serif">
              From idea to{" "}
              <span className="text-ink italic">flowing water</span>
            </h2>
          </Reveal>

          <div className="relative grid grid-cols-1 gap-10 md:grid-cols-5 md:gap-6">
            <Reveal className="absolute left-0 right-0 top-[27px] hidden h-px md:block" variant="fade-left">
              <div className="h-px w-full bg-gradient-to-r from-gold via-cyan to-transparent" />
            </Reveal>
            {process.map((p, i) => (
              <Reveal key={p.value} delay={0.2 + i * 0.15} className="group relative max-md:flex max-md:gap-5">
                <div className="relative z-[1] mb-6 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-paper font-serif text-lg font-bold text-gold-ink transition-all duration-300 group-hover:bg-gold group-hover:text-navy-deep group-hover:scale-110">
                  {p.value}
                </div>
                <div>
                  <h3 className="mb-2 text-[20px] font-bold font-serif text-ink">{p.title}</h3>
                  <p className="text-[14px] font-light text-muted">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Fountain designs & services */}
      {(designs.length > 0 || services.length > 0) && (
        <section data-sec="about-build" className="px-7 max-md:px-4 py-28 max-md:py-20">
          <div className="mx-auto max-w-[1240px]">
            <Reveal className="mb-12 max-w-[640px]">
              <div className="flex items-center gap-3.5 mb-4.5 text-gold-ink text-xs font-semibold tracking-[3px] uppercase before:content-[''] before:w-8.5 before:h-px before:bg-gold">
                What We Build
              </div>
              <h2 className="text-[clamp(28px,4vw,42px)] max-md:text-[44px] max-md:leading-[1.02] max-md:tracking-[-0.035em] font-bold text-ink font-serif">
                Fountain designs &amp;{" "}
                <span className="text-ink italic">services</span>
              </h2>
            </Reveal>
            <div className="grid gap-6 lg:grid-cols-2">
              {designs.length > 0 && <CheckList title="Fountain designs" items={designs} />}
              {services.length > 0 && <CheckList title="Musical dancing fountains & services" items={services} />}
            </div>
          </div>
        </section>
      )}

      {/* Vision & mission */}
      {missionVision.length > 0 && (
        <section data-sec="about-mission" className="bg-sand px-7 max-md:px-4 py-24 max-md:py-16">
          <div className="mx-auto grid max-w-[1240px] gap-10 md:grid-cols-2">
            {missionVision.map((m, i) => (
              <Reveal key={m.title} delay={i * 0.1}>
                <div className="mb-3 text-xs font-semibold uppercase tracking-[3px] text-gold-ink">{m.title}</div>
                <p className="text-[20px] font-light leading-relaxed text-ink md:text-[24px]">{m.body}</p>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <CtaSection />
      <Footer />
    </>
  );
}
