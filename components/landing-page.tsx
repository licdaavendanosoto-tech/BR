"use client";

import Image from "next/image";
import { FormEvent, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { content, Language, navItems, SiteContent } from "@/lib/content";

const easing: [number, number, number, number] = [0.16, 1, 0.3, 1];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: easing }
  }
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08
    }
  }
};

type SectionProps = {
  id: string;
  children: React.ReactNode;
  className?: string;
};

type ContactForm = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  message: string;
};

const initialForm: ContactForm = {
  name: "",
  email: "",
  company: "",
  projectType: "Tokenization",
  message: ""
};

function Section({ id, children, className = "" }: SectionProps) {
  return (
    <motion.section
      id={id}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={`section-pad relative ${className}`}
    >
      {children}
    </motion.section>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-brand-neon">
      <span className="h-px w-8 bg-brand-neon/70" aria-hidden="true" />
      {children}
    </p>
  );
}

function PrimaryButton({
  href,
  children,
  className = ""
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-full bg-brand-neon px-6 text-sm font-bold text-brand-black transition duration-500 ease-premium hover:bg-brand-hover hover:shadow-glow-strong focus:outline-none focus:ring-2 focus:ring-brand-neon focus:ring-offset-2 focus:ring-offset-brand-black ${className}`}
    >
      {children}
    </a>
  );
}

function SecondaryButton({
  href,
  children,
  className = ""
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.15] bg-white/[0.03] px-6 text-sm font-semibold text-brand-text transition duration-500 ease-premium hover:border-brand-neon/60 hover:text-brand-neon hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-brand-neon focus:ring-offset-2 focus:ring-offset-brand-black ${className}`}
    >
      {children}
    </a>
  );
}

function LanguageToggle({
  language,
  setLanguage
}: {
  language: Language;
  setLanguage: (language: Language) => void;
}) {
  return (
    <div className="flex items-center rounded-full border border-white/10 bg-white/[0.04] p-1 text-xs font-semibold text-brand-muted">
      {(["en", "es"] as Language[]).map((item) => (
        <button
          key={item}
          type="button"
          aria-pressed={language === item}
          onClick={() => setLanguage(item)}
          className={`rounded-full px-3 py-2 uppercase transition duration-500 ease-premium ${
            language === item
              ? "bg-brand-neon text-brand-black"
              : "hover:text-brand-text"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

function Header({
  language,
  setLanguage,
  t
}: {
  language: Language;
  setLanguage: (language: Language) => void;
  t: SiteContent;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-brand-black/[0.78] backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-brand-neon focus:ring-offset-2 focus:ring-offset-brand-black"
          aria-label="BlockRock home"
        >
          <Image
            src="/blockrock-logo.svg"
            alt="BlockRock"
            width={185}
            height={46}
            priority
            className="h-auto w-[168px] sm:w-[185px]"
          />
        </a>

        <nav
          className="hidden items-center gap-1 xl:flex"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-xs font-medium text-brand-muted transition duration-500 ease-premium hover:bg-white/[0.04] hover:text-brand-text"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageToggle language={language} setLanguage={setLanguage} />
          <PrimaryButton href="#contact" className="min-h-10 px-5">
            {t.ctas.primary}
          </PrimaryButton>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <div className="md:hidden">
            <LanguageToggle language={language} setLanguage={setLanguage} />
          </div>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-brand-text"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open navigation menu"
          >
            <span className="sr-only">Menu</span>
            <span className="relative h-4 w-5" aria-hidden="true">
              <span className="absolute left-0 top-0 h-px w-5 bg-current" />
              <span className="absolute left-0 top-2 h-px w-5 bg-current" />
              <span className="absolute left-0 top-4 h-px w-5 bg-current" />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="border-t border-white/10 bg-brand-charcoal px-4 py-5 xl:hidden"
        >
          <div className="mx-auto grid max-w-7xl gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-brand-muted transition duration-500 ease-premium hover:border-brand-neon/40 hover:text-brand-text"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
              <LanguageToggle language={language} setLanguage={setLanguage} />
              <PrimaryButton href="#contact">{t.ctas.primary}</PrimaryButton>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function Hero({ t, language }: { t: SiteContent; language: Language }) {
  return (
    <section
      id="home"
      className="relative isolate min-h-screen overflow-hidden border-b border-white/10 bg-brand-black pt-28"
    >
      <div className="absolute inset-0 hero-grid opacity-70" aria-hidden="true" />
      <div className="absolute inset-0 hero-glow" aria-hidden="true" />
      <div className="absolute right-0 top-20 hidden h-[640px] w-[52vw] xl:block">
        <NetworkScene />
      </div>

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-16 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.div variants={reveal} className="mb-7">
            <Image
              src="/blockrock-logo.svg"
              alt="BlockRock"
              width={285}
              height={70}
              priority
              className="h-auto w-[240px] sm:w-[285px]"
            />
          </motion.div>

          <motion.p
            variants={reveal}
            className="mb-5 inline-flex rounded-full border border-brand-neon/[0.35] bg-brand-neon/[0.08] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand-neon"
          >
            {t.hero.eyebrow}
          </motion.p>

          <motion.h1
            variants={reveal}
            className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-normal text-brand-text sm:text-6xl lg:text-7xl"
          >
            Legal Infrastructure for the{" "}
            <span className="text-brand-neon">Next Digital Economy.</span>
          </motion.h1>

          <motion.p
            variants={reveal}
            className="mt-7 max-w-2xl text-lg leading-8 text-brand-muted sm:text-xl"
          >
            {t.hero.lead}
          </motion.p>

          <motion.p
            variants={reveal}
            className="mt-5 max-w-2xl border-l border-brand-neon/[0.45] pl-5 text-base leading-7 text-brand-text"
          >
            {t.hero.filter}
          </motion.p>

          {language === "es" ? (
            <motion.p
              variants={reveal}
              className="mt-4 max-w-2xl text-sm text-brand-subtle"
            >
              {t.languageNotice}
            </motion.p>
          ) : null}

          <motion.div variants={reveal} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <PrimaryButton href="#contact">{t.ctas.primary}</PrimaryButton>
            <SecondaryButton href="#story">{t.ctas.secondary}</SecondaryButton>
          </motion.div>

          <motion.div
            variants={stagger}
            className="mt-12 grid gap-3 sm:grid-cols-3"
            aria-label="BlockRock positioning signals"
          >
            {t.hero.proof.map((item) => (
              <motion.div
                key={item}
                variants={reveal}
                className="rounded-lg border border-white/10 bg-white/[0.035] px-4 py-4 text-sm text-brand-muted"
              >
                <span className="mb-3 block h-1.5 w-1.5 rounded-full bg-brand-neon shadow-glow" />
                {item}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.15, ease: easing, delay: 0.25 }}
      className="hero-composition relative min-h-[620px] sm:min-h-[560px] lg:min-h-[640px]"
      aria-hidden="true"
    >
      <div className="absolute inset-0 rounded-lg border border-brand-neon/20 bg-white/[0.025] backdrop-blur-sm" />
      <div className="absolute -left-6 top-20 hidden w-56 rounded-lg border border-white/10 bg-brand-black/[0.82] p-5 shadow-glow lg:block">
        <p className="text-xs uppercase tracking-[0.22em] text-brand-neon">Risk layer</p>
        <p className="mt-5 text-2xl font-semibold leading-tight text-brand-text">
          Structure before exposure.
        </p>
        <div className="mt-6 grid gap-3">
          {["Asset", "Rights", "Compliance"].map((item) => (
            <div key={item} className="flex items-center justify-between border-t border-white/10 pt-3 text-sm text-brand-muted">
              <span>{item}</span>
              <span className="h-2 w-2 rounded-full bg-brand-neon" />
            </div>
          ))}
        </div>
      </div>

      <div className="absolute left-[8%] right-[6%] top-8 overflow-hidden rounded-lg border border-white/10 bg-brand-black/[0.9] shadow-[0_32px_90px_rgba(4,15,15,0.7)]">
        <div className="hero-card-grid absolute inset-0 opacity-70" />
        <div className="absolute inset-x-0 top-0 h-44 bg-[radial-gradient(circle_at_50%_0%,rgba(74,152,38,0.32),transparent_62%)]" />
        <div className="relative p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <Image
              src="/blockrock-logo.svg"
              alt=""
              width={152}
              height={38}
              className="h-auto w-[140px]"
            />
            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-brand-muted">
              Advisory OS
            </span>
          </div>

          <div className="mx-auto max-w-md py-14 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-neon">
              Legal infrastructure
            </p>
            <h3 className="mt-4 text-4xl font-semibold leading-tight text-brand-text sm:text-5xl">
              Complex projects need more than documents.
            </h3>
            <p className="mx-auto mt-5 max-w-sm text-sm leading-6 text-brand-muted">
              Corporate structure, investor readiness, governance and risk mapped before deployment.
            </p>
          </div>

          <div className="hidden gap-3 sm:grid sm:grid-cols-3">
            {["Investment", "Compliance", "Governance"].map((item, index) => (
              <div key={item} className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-brand-subtle">
                  0{index + 1}
                </p>
                <p className="mt-4 text-sm font-semibold text-brand-text">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-0 right-0 mx-auto grid max-w-[620px] gap-3 px-4 sm:grid-cols-3">
        {["Partner-driven", "Cross-border lens", "High-stakes structures"].map((item) => (
          <div key={item} className="floating-pill">
            <span className="h-2 w-2 rounded-full bg-brand-neon" />
            {item}
          </div>
        ))}
      </div>

      <div className="absolute -right-2 bottom-28 hidden w-52 rounded-lg border border-white/10 bg-brand-black/[0.86] p-5 shadow-glow lg:block">
        <p className="text-xs uppercase tracking-[0.22em] text-brand-neon">Decision layer</p>
        <p className="mt-5 text-lg font-semibold leading-snug text-brand-text">
          Law, technology and strategy aligned before market entry.
        </p>
      </div>
    </motion.div>
  );
}

function NetworkScene() {
  return (
    <div className="relative h-full w-full opacity-80">
      <span className="network-node left-[20%] top-[14%]" />
      <span className="network-node left-[52%] top-[8%]" />
      <span className="network-node left-[78%] top-[28%]" />
      <span className="network-node left-[34%] top-[48%]" />
      <span className="network-node left-[68%] top-[62%]" />
      <span className="network-node left-[18%] top-[74%]" />
      <span className="network-line left-[22%] top-[18%] w-[33%] rotate-[10deg]" />
      <span className="network-line left-[54%] top-[14%] w-[28%] rotate-[36deg]" />
      <span className="network-line left-[34%] top-[51%] w-[36%] rotate-[13deg]" />
      <span className="network-line left-[22%] top-[75%] w-[47%] -rotate-[12deg]" />
      <span className="network-line left-[35%] top-[50%] w-[35%] -rotate-[50deg]" />
    </div>
  );
}

function Story({ t }: { t: SiteContent }) {
  return (
    <Section id="story" className="bg-brand-charcoal">
      <div className="mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div>
          <Eyebrow>{t.story.eyebrow}</Eyebrow>
          <h2 className="section-title">{t.story.title}</h2>
        </div>
        <div>
          <p className="large-copy">{t.story.body}</p>
          <div className="mt-8 rounded-lg border border-brand-neon/[0.35] bg-brand-neon/[0.08] p-6">
            <p className="text-2xl font-semibold leading-snug text-brand-text">
              {t.story.highlight}
            </p>
          </div>
          <div className="mt-7 grid gap-3">
            {t.story.points.map((point) => (
              <div
                key={point}
                className="flex gap-4 rounded-lg border border-white/10 bg-white/[0.03] p-4 text-brand-muted"
              >
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-neon" />
                <p>{point}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

function CardGrid({
  items,
  columns = "lg:grid-cols-3"
}: {
  items: { title: string; copy: string }[];
  columns?: string;
}) {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={`grid gap-4 md:grid-cols-2 ${columns}`}
    >
      {items.map((item) => (
        <motion.article key={item.title} variants={reveal} className="premium-card group">
          <span className="mb-8 block h-1.5 w-8 rounded-full bg-brand-neon transition duration-500 ease-premium group-hover:w-14 group-hover:shadow-glow" />
          <h3 className="text-xl font-semibold text-brand-text">{item.title}</h3>
          <p className="mt-4 leading-7 text-brand-muted">{item.copy}</p>
        </motion.article>
      ))}
    </motion.div>
  );
}

function LegalSection({ t }: { t: SiteContent }) {
  return (
    <Section id="legal" className="bg-brand-black">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <Eyebrow>{t.legal.eyebrow}</Eyebrow>
          <h2 className="section-title">{t.legal.title}</h2>
          <p className="large-copy mt-6">{t.legal.intro}</p>
        </div>
        <CardGrid items={t.legal.cards} />
      </div>
    </Section>
  );
}

function BlockchainTokenizationSection({ t }: { t: SiteContent }) {
  return (
    <Section id="blockchain-tokenization" className="bg-brand-charcoal">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <Eyebrow>{t.blockchain.eyebrow}</Eyebrow>
            <p className="mb-5 text-lg font-semibold text-brand-neon sm:text-xl">
              {t.blockchain.slogan}
            </p>
            <h2 className="section-title">{t.blockchain.title}</h2>
            <p className="large-copy mt-6">{t.blockchain.intro}</p>
          </div>
          <div className="rounded-lg border border-brand-neon/[0.35] bg-brand-neon/[0.08] p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-neon">
              Strategic outcomes
            </p>
            <div className="mt-6 grid gap-4">
              {t.blockchain.outcomes.map((item) => (
                <div key={item} className="flex gap-4 text-brand-muted">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-neon" />
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-16">
          <CardGrid items={t.blockchain.cards} columns="lg:grid-cols-4" />
        </div>
      </div>
    </Section>
  );
}

function AIGovernanceSection({ t }: { t: SiteContent }) {
  return (
    <Section id="ai-governance" className="bg-brand-black">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-4xl">
          <Eyebrow>{t.ai.eyebrow}</Eyebrow>
          <h2 className="section-title">{t.ai.title}</h2>
          <p className="large-copy mt-6">{t.ai.intro}</p>
        </div>
        <CardGrid items={t.ai.cards} columns="lg:grid-cols-4" />
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-lg border border-white/10 bg-white/[0.03] p-6 sm:flex-row sm:items-center">
          <p className="text-2xl font-semibold text-brand-text">{t.ai.closing}</p>
          <SecondaryButton href="#contact">{t.ctas.partners}</SecondaryButton>
        </div>
      </div>
    </Section>
  );
}

function WhyBlockRock({ t }: { t: SiteContent }) {
  return (
    <Section id="why-blockrock" className="bg-brand-section">
      <div className="mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <Eyebrow>{t.why.eyebrow}</Eyebrow>
          <h2 className="section-title">{t.why.title}</h2>
        </div>
        <div className="grid gap-4">
          {t.why.points.map((point, index) => (
            <div
              key={point}
              className="rounded-lg border border-white/10 bg-brand-black/[0.55] p-5 transition duration-500 ease-premium hover:border-brand-neon/[0.35]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-neon">
                0{index + 1}
              </p>
              <p className="mt-3 text-lg leading-8 text-brand-muted">{point}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Founders({ t }: { t: SiteContent }) {
  return (
    <Section id="founders" className="bg-brand-charcoal">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-4xl">
          <Eyebrow>{t.founders.eyebrow}</Eyebrow>
          <h2 className="section-title">{t.founders.title}</h2>
          <p className="large-copy mt-6">{t.founders.intro}</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {t.founders.profiles.map((profile) => (
            <article key={profile.image} className="premium-card grid gap-6 sm:grid-cols-[220px_1fr]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-white/10 bg-brand-black grayscale">
                <Image
                  src={profile.image}
                  alt={`${profile.name} portrait placeholder`}
                  fill
                  sizes="(min-width: 1024px) 220px, 100vw"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-neon">
                  {profile.title}
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-brand-text">
                  {profile.name}
                </h3>
                <p className="mt-4 leading-7 text-brand-muted">{profile.bio}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {profile.focus.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-brand-neon/[0.35] bg-brand-neon/[0.08] px-3 py-1 text-xs text-brand-neon"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <a
                  href={profile.linkedIn}
                  className="mt-6 inline-flex rounded-full border border-white/[0.15] px-4 py-2 text-sm font-semibold text-brand-text transition duration-500 ease-premium hover:border-brand-neon/50 hover:text-brand-neon"
                >
                  LinkedIn
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 rounded-lg border border-brand-neon/25 bg-brand-neon/[0.07] p-5 leading-7 text-brand-muted">
          {t.founders.authority}
        </p>
      </div>
    </Section>
  );
}

function Industries({ t }: { t: SiteContent }) {
  return (
    <Section id="industries" className="bg-brand-black">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-4xl">
          <Eyebrow>{t.industries.eyebrow}</Eyebrow>
          <h2 className="section-title">{t.industries.title}</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {t.industries.items.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-brand-muted transition duration-500 ease-premium hover:border-brand-neon/40 hover:text-brand-text"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}

function StrategicCTA({ t }: { t: SiteContent }) {
  return (
    <Section id="strategic-consultation" className="overflow-hidden bg-brand-section">
      <div className="absolute inset-0 cta-glow" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <Eyebrow>{t.finalCta.eyebrow}</Eyebrow>
          <h2 className="text-4xl font-semibold leading-tight text-brand-text sm:text-5xl lg:text-6xl">
            {t.finalCta.title}
          </h2>
          <p className="large-copy mt-6 max-w-3xl">{t.finalCta.copy}</p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <PrimaryButton href="#contact">{t.ctas.partners}</PrimaryButton>
            <SecondaryButton href="mailto:info@blockrockcorp.io">
              info@blockrockcorp.io
            </SecondaryButton>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Contact({ t }: { t: SiteContent }) {
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(`Strategic consultation request: ${form.company || form.name}`);
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Company: ${form.company}`,
        `Project type: ${form.projectType}`,
        "",
        form.message
      ].join("\n")
    );
    return `mailto:${t.contact.email}?subject=${subject}&body=${body}`;
  }, [form, t.contact.email]);

  function updateField(field: keyof ContactForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setError("");
    setSubmitted(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setError("Please include your name, email and project context.");
      return;
    }

    setSubmitted(true);
    window.location.href = mailto;
  }

  return (
    <Section id="contact" className="bg-brand-black">
      <div className="mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <Eyebrow>{t.contact.eyebrow}</Eyebrow>
          <h2 className="section-title">{t.contact.title}</h2>
          <p className="large-copy mt-6">{t.contact.intro}</p>

          <div className="mt-8 grid gap-4">
            <a className="contact-link" href={`mailto:${t.contact.email}`}>
              <span>Email</span>
              {t.contact.email}
            </a>
            <a
              className="contact-link"
              href="https://wa.me/50672635525"
              target="_blank"
              rel="noreferrer"
            >
              <span>WhatsApp</span>
              {t.contact.phone}
            </a>
            <div className="contact-link">
              <span>Location</span>
              {t.contact.location}
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-white/10 bg-brand-section p-5 sm:p-7"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="form-field">
              <span>Name</span>
              <input
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                autoComplete="name"
                type="text"
                required
              />
            </label>
            <label className="form-field">
              <span>Email</span>
              <input
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                autoComplete="email"
                type="email"
                required
              />
            </label>
            <label className="form-field">
              <span>Company</span>
              <input
                value={form.company}
                onChange={(event) => updateField("company", event.target.value)}
                autoComplete="organization"
                type="text"
              />
            </label>
            <label className="form-field">
              <span>Project type</span>
              <select
                value={form.projectType}
                onChange={(event) => updateField("projectType", event.target.value)}
              >
                {t.contact.projectTypes.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="form-field mt-5">
            <span>Message</span>
            <textarea
              value={form.message}
              onChange={(event) => updateField("message", event.target.value)}
              required
              rows={6}
            />
          </label>

          {error ? <p className="mt-4 text-sm text-brand-hover">{error}</p> : null}
          {submitted ? (
            <p className="mt-4 text-sm text-brand-muted">{t.contact.formSuccess}</p>
          ) : null}

          <button
            type="submit"
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brand-neon px-6 text-sm font-bold text-brand-black transition duration-500 ease-premium hover:bg-brand-hover hover:shadow-glow-strong focus:outline-none focus:ring-2 focus:ring-brand-neon focus:ring-offset-2 focus:ring-offset-brand-section sm:w-auto"
          >
            {t.ctas.primary}
          </button>
        </form>
      </div>
    </Section>
  );
}

function Footer({ t }: { t: SiteContent }) {
  return (
    <footer className="border-t border-white/10 bg-brand-charcoal py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <Image
            src="/blockrock-logo.svg"
            alt="BlockRock"
            width={178}
            height={44}
            className="h-auto w-[178px]"
          />
          <p className="mt-4 max-w-md text-sm leading-6 text-brand-subtle">
            {t.footer.note}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-brand-subtle transition duration-500 ease-premium hover:text-brand-neon"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export function LandingPage() {
  const [language, setLanguage] = useState<Language>("en");
  const t = content[language];

  return (
    <>
      <Header language={language} setLanguage={setLanguage} t={t} />
      <main>
        <Hero t={t} language={language} />
        <Story t={t} />
        <LegalSection t={t} />
        <BlockchainTokenizationSection t={t} />
        <AIGovernanceSection t={t} />
        <WhyBlockRock t={t} />
        <Founders t={t} />
        <Industries t={t} />
        <StrategicCTA t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
