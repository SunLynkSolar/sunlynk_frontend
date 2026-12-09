import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ShieldCheck,
  Wrench,
  Umbrella,
  Check,
  X,
  FileText,
  Camera,
  Siren,
  Phone,
  MessageCircle,
  Eye,
  Hand,
  PackageCheck,
  Gauge,
  CalendarRange,
  Cable,
} from "lucide-react";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FAQSchema from "@/components/FAQSchema";
import { CoverageExplorer, WhatIfFilter } from "@/components/solar-insurance/InsuranceInteractive";
import {
  protectionLayers,
  policyTerms,
  exclusions,
  claimSteps,
  insuranceFaqs,
  whatIfScenarios,
  standardLine,
  whatsappLink,
} from "@/data/solarInsurance";

const DESCRIPTION =
  "Add solar insurance to your SunLynk Solar rooftop system: cover against fire, storms, floods, hail, theft and accidental damage, alongside LynkRepair and the ₹8 per unit LynkSure generation guarantee.";

export const metadata: Metadata = {
  title: "Solar Panel Insurance for Your Rooftop System | SunLynk Solar",
  description: DESCRIPTION,
  alternates: { canonical: "/solar-insurance/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Your Solar Investment, 100% Protected Against the Unpredictable | SunLynk Solar",
    description: DESCRIPTION,
    url: "https://www.sunlynksolar.com/solar-insurance/",
    images: [
      {
        url: "https://www.sunlynksolar.com/new_assets/solar-insurance-hero.webp",
        width: 1400,
        height: 933,
        alt: "Rooftop solar plant installed by SunLynk Solar",
      },
    ],
  },
};

const layerIcons = [ShieldCheck, Wrench, Umbrella];
const termIcons = [Gauge, Cable, CalendarRange];
const stepIcons = [Hand, Camera, Siren, Phone, PackageCheck];

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#3F7A12] mb-3">
    <span className="h-0.5 w-10 bg-[#53BB6C]" /> {children}
  </p>
);

export default function SolarInsurancePage() {
  const schemaFaqs = [
    ...insuranceFaqs.map((f) => ({ question: f.q, answer: f.plain })),
    ...whatIfScenarios.map((s) => ({ question: s.q, answer: s.a })),
  ];

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.sunlynksolar.com/solar-insurance/",
    url: "https://www.sunlynksolar.com/solar-insurance/",
    name: "Solar Panel Insurance Built Into Every System | SunLynk Solar",
    description: DESCRIPTION,
    inLanguage: "en-IN",
    publisher: { "@type": "Organization", name: "SunLynk Solar", url: "https://www.sunlynksolar.com/" },
  };

  return (
    <div className="bg-white text-[#231F20]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
      <BreadcrumbSchema
        items={[
          { name: "Home", item: "/" },
          { name: "Solar Insurance", item: "/solar-insurance/" },
        ]}
      />
      <FAQSchema items={schemaFaqs} />

      {/* Hero */}
      <section className="relative bg-[#06341C] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-14 md:py-20 grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-white/75 mb-5">
              <Link href="/" className="hover:text-white">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-white">Solar Insurance</span>
            </nav>
            <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#53BB6C] mb-4">
              <span className="h-0.5 w-10 bg-[#53BB6C]" /> Solar insurance, available with every SunLynk Solar system
            </p>
            <h1 className="text-3xl md:text-[46px] font-extrabold leading-[1.08] tracking-tight">
              Your Solar Investment, <span className="text-[#72B228]">100% Protected</span> Against the Unpredictable
            </h1>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-white/90 max-w-xl">
              Add comprehensive cover for extreme weather, theft and accidental damage to your SunLynk Solar system,
              up to your full Solar Sum Insured.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-lg bg-[#006B37] border border-white/40 px-6 py-3 text-sm font-bold text-white hover:bg-[#24964C] transition-colors"
              >
                Get Free Consultation
              </Link>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#06341C] hover:bg-[#F2F7EC] transition-colors"
              >
                <MessageCircle size={18} /> WhatsApp Us
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl overflow-hidden border border-white/15">
              <Image
                src="/new_assets/solar-insurance-hero.webp"
                alt="Rooftop solar plant installed by SunLynk Solar"
                width={1400}
                height={933}
                priority
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-5 left-4 right-4 grid grid-cols-3 gap-2 md:gap-3">
              {[
                ["14", "Calamities & risks covered"],
                ["10", "Panel coverages"],
                ["4", "Overall plant coverages"],
              ].map(([n, label]) => (
                <a
                  key={label}
                  href="#at-a-glance"
                  className="rounded-xl bg-white text-[#231F20] px-3 py-3 shadow-lg hover:bg-[#F2F7EC] transition-colors"
                >
                  <b className="block text-2xl font-extrabold text-[#006B37] leading-none">{n}</b>
                  <span className="block mt-1 text-[11px] md:text-xs leading-snug">{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Plan at a glance + coverage (interactive) */}
      <CoverageExplorer />

      {/* Three layers */}
      <section id="who-pays" className="py-16 md:py-20 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mb-10">
            <Eyebrow>One package, three layers</Eyebrow>
            <h2 className="text-2xl md:text-[26px] font-bold leading-tight">
              Three layers of protection, all in one SunLynk Solar package
            </h2>
            <p className="mt-3 text-[#231F20]/75 leading-relaxed">
              A panel warranty on its own covers only one kind of problem. With SunLynk Solar you don&apos;t have to
              piece protection together from different places: you can have all three layers in one package, each
              covering a different kind of problem.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {protectionLayers.map((l, i) => {
              const Icon = layerIcons[i] || ShieldCheck;
              return (
                <article
                  key={l.title}
                  className={`relative rounded-2xl p-6 border ${
                    l.highlight ? "bg-[#F2F7EC] border-[#006B37]" : "bg-white border-[#06341C]/10"
                  }`}
                >
                  {l.tag && (
                    <span className="absolute -top-3 right-5 rounded-full bg-[#006B37] px-3 py-1 text-xs font-bold text-white">
                      {l.tag}
                    </span>
                  )}
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F7931D]/15 ring-2 ring-[#F7931D]">
                    <Icon size={24} className="text-[#06341C]" />
                  </span>
                  <h3 className="mt-4 text-[19px] font-semibold text-[#3F7A12]">{l.title}</h3>
                  <dl className="mt-3 space-y-3 text-sm leading-relaxed">
                    <div>
                      <dt className="flex items-center gap-1.5 font-bold text-[#231F20]">
                        <Check size={16} className="text-[#24964C]" /> Covers
                      </dt>
                      <dd className="mt-1 text-[#231F20]/80">{l.covers}</dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1.5 font-bold text-[#231F20]">
                        <X size={16} className="text-[#6B7568]" /> Left to the other layers
                      </dt>
                      <dd className="mt-1 text-[#6B7568]">{l.left}</dd>
                    </div>
                  </dl>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Policy terms */}
      <section id="policy-terms" className="py-16 md:py-20 bg-[#F2F7EC] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mb-10">
            <Eyebrow>Policy terms</Eyebrow>
            <h2 className="text-2xl md:text-[26px] font-bold leading-tight">
              Three terms worth knowing, in plain words
            </h2>
            <p className="mt-3 text-[#231F20]/75">
              They decide how much your cover pays and when. We&apos;ll walk you through each one for your system.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {policyTerms.map((t, i) => {
              const Icon = termIcons[i] || FileText;
              return (
                <div key={t.title} className="rounded-2xl bg-white border border-[#06341C]/10 p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F7931D]/15 ring-2 ring-[#F7931D]">
                    <Icon size={22} className="text-[#06341C]" />
                  </span>
                  <h3 className="mt-4 text-[19px] font-semibold text-[#3F7A12]">{t.title}</h3>
                  <p className="mt-2 text-sm text-[#231F20]/80 leading-relaxed">{t.text}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-sm">
            More solar words explained in our{" "}
            <Link href="/solar-glossary" className="font-bold text-[#006B37] underline underline-offset-2">
              Solar Glossary →
            </Link>
          </p>
        </div>
      </section>

      {/* Exclusions and claims */}
      <section id="exclusions-claims" className="py-16 md:py-20 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#06341C]/10 bg-[#F2F7EC] p-6 md:p-8">
            <h2 className="text-2xl md:text-[26px] font-bold leading-tight">
              What the insurance layer doesn&apos;t include
            </h2>
            <p className="mt-3 text-sm text-[#231F20]/80 leading-relaxed">
              Your policy wording has the full list of exclusions, and it&apos;s worth reading before you need it.
              These are the ones most solar and home policies share:
            </p>
            <ul className="mt-5 space-y-3">
              {exclusions.map((x) => (
                <li key={x} className="flex gap-3 text-sm">
                  <X size={18} className="mt-0.5 shrink-0 text-[#6B7568]" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#06341C]/10 bg-white p-6 md:p-8">
            <h2 className="text-2xl md:text-[26px] font-bold leading-tight">If something happens, we help you claim</h2>
            <p className="mt-3 text-sm text-[#231F20]/80 leading-relaxed">
              You won&apos;t be dealing with an insurer on your own. Call us first, and we&apos;ll guide you through
              each step. Move quickly: there are time limits for reporting a loss.
            </p>
            <ol className="mt-5 space-y-4">
              {claimSteps.map((s, i) => {
                const Icon = stepIcons[i] || Eye;
                return (
                  <li key={s.title} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#006B37] text-white text-sm font-bold">
                      {i + 1}
                    </span>
                    <div>
                      <b className="flex items-center gap-2 text-[15px]">
                        <Icon size={16} className="text-[#3F7A12]" /> {s.title}
                      </b>
                      <p className="mt-1 text-sm text-[#231F20]/75 leading-relaxed">{s.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faq" className="py-16 md:py-20 bg-[#F2F7EC] scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4">
          <div className="mb-8">
            <Eyebrow>FAQs</Eyebrow>
            <h2 className="text-2xl md:text-[26px] font-bold leading-tight">
              Solar insurance with SunLynk Solar: common questions
            </h2>
          </div>
          <div className="space-y-3">
            {insuranceFaqs.map((f, i) => (
              <details
                key={f.q}
                open={i === 0}
                className="group rounded-xl border border-[#06341C]/10 bg-white px-5 py-4"
              >
                <summary className="cursor-pointer list-none font-semibold text-[#231F20] flex items-center justify-between gap-4">
                  {f.q}
                  <span className="text-[#006B37] text-xl leading-none transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm text-[#231F20]/80 leading-relaxed">
                  <strong className="text-[#231F20]">{f.lead}</strong> {f.body}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* What if */}
      <section id="what-if" className="py-16 md:py-20 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mb-8">
            <Eyebrow>What if?</Eyebrow>
            <h2 className="text-2xl md:text-[26px] font-bold leading-tight">
              What if something happens to my solar system?
            </h2>
            <p className="mt-3 text-[#231F20]/75">
              Pick a type of risk to see real rooftop situations and how your SunLynk Solar system is protected.
            </p>
          </div>
          <WhatIfFilter />
          <p className="mt-5 text-xs text-[#6B7568]">
            Examples are illustrations. The policy wording decides every actual claim.
          </p>
        </div>
      </section>

      {/* CTA and disclaimer */}
      <section className="pb-16 md:pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="rounded-2xl bg-[#06341C] text-white p-8 md:p-10 grid gap-8 lg:grid-cols-[1.4fr_1fr] items-center">
            <div>
              <h2 className="text-2xl md:text-[26px] font-bold leading-tight">
                Protect your solar investment with SunLynk Solar
              </h2>
              <p className="mt-3 text-white/90 leading-relaxed">
                Book a free site survey. We&apos;ll design your system, show you the units your roof can produce, and
                explain the insurance plan you can add, alongside LynkRepair and LynkSure, all in writing.
              </p>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {["Fire, storm and flood", "Theft and hail", "₹8 per unit generation guarantee*"].map((x) => (
                  <li key={x} className="flex items-center gap-2">
                    <Check size={16} className="text-[#53BB6C]" /> {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <Link
                href="/contact"
                className="rounded-lg bg-[#006B37] border border-white/40 px-6 py-3 text-center text-sm font-bold text-white hover:bg-[#24964C] transition-colors"
              >
                Book Free Site Survey
              </Link>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#06341C] hover:bg-[#F2F7EC] transition-colors"
              >
                <MessageCircle size={18} /> WhatsApp Us
              </a>
              <a
                href="tel:+918573003001"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/60 px-6 py-3 text-sm font-bold text-white hover:bg-white/10 transition-colors"
              >
                <Phone size={18} /> Call +91 8573003001
              </a>
            </div>
          </div>
          <p className="mt-6 text-xs leading-relaxed text-[#6B7568]">
            Insurance is the subject matter of solicitation. Cover is subject to the terms, conditions and exclusions
            in the policy wording and schedule issued by the insurer. The coverage summary on this page is for
            information only, and the examples are illustrations, not claim decisions. LynkSure, LynkRepair and other
            SunLynk Solar plan terms apply.
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#6B7568]">{standardLine}</p>
        </div>
      </section>
    </div>
  );
}
