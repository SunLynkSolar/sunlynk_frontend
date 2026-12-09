"use client";

import React, { useState } from "react";
import {
  CloudLightning,
  Lock,
  Flame,
  Hammer,
  Check,
  ChevronDown,
  Umbrella,
  Droplets,
  Zap,
  Sun,
  TriangleAlert,
  KeyRound,
  Layers,
} from "lucide-react";
import { coveragePillars, coverTree, whatIfScenarios } from "@/data/solarInsurance";

const pillarIcons: Record<string, React.ElementType> = {
  weather: CloudLightning,
  theft: Lock,
  fire: Flame,
  accidents: Hammer,
};

type PillarKey = (typeof coveragePillars)[number]["key"];

export function CoverageExplorer() {
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const toggle = (key: string) => setOpen((o) => ({ ...o, [key]: !o[key] }));
  const anyClosed = coveragePillars.some((p) => !open[p.key]);
  const toggleAll = () =>
    setOpen(Object.fromEntries(coveragePillars.map((p) => [p.key, anyClosed])));

  const openAndScroll = (key: PillarKey) => {
    setOpen((o) => ({ ...o, [key]: true }));
    setTimeout(() => {
      document.getElementById(`pl-${key}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 50);
  };

  return (
    <>
      {/* At a glance */}
      <section id="at-a-glance" className="py-16 md:py-20 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#3F7A12] mb-3">
              <span className="h-0.5 w-10 bg-[#53BB6C]" /> The plan at a glance
            </p>
            <h2 className="text-2xl md:text-[26px] font-bold text-[#231F20] leading-tight">
              14 calamities and risks covered by the plan
            </h2>
            <p className="mt-3 text-[#231F20]/75">Everything the plan covers, at a glance.</p>
          </div>

          <div className="rounded-2xl border border-[#06341C]/10 bg-[#F2F7EC] p-5 md:p-8">
            <div className="flex items-center gap-4 rounded-xl bg-[#06341C] text-white p-5 md:p-6 max-w-2xl mx-auto">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full ring-2 ring-[#F7931D] bg-[#F7931D]/15">
                <Umbrella size={24} className="text-white" />
              </span>
              <span className="text-4xl font-extrabold leading-none">14</span>
              <span className="font-semibold leading-snug">
                Various Natural Calamities &amp; Risks Covered
                <small className="block text-sm font-normal text-white/80">
                  One plan, added to your solar package
                </small>
              </span>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {coverTree.map((branch) => (
                <div key={branch.title} className="rounded-xl bg-white border border-[#06341C]/10 p-5">
                  <div className="flex items-center gap-3 pb-4 border-b border-[#06341C]/10">
                    <span className="text-3xl font-extrabold text-[#006B37] leading-none">{branch.count}</span>
                    <span className="font-bold text-[#231F20] leading-snug">
                      {branch.title}
                      <small className="block text-sm font-normal text-[#6B7568]">{branch.sub}</small>
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {branch.items.map((it) => (
                      <li key={it.text}>
                        <a
                          href={`#pl-${it.target}`}
                          onClick={() => openAndScroll(it.target as PillarKey)}
                          className="flex items-start gap-2.5 rounded-lg px-2 py-1.5 text-sm text-[#231F20] hover:bg-[#F2F7EC] transition-colors"
                        >
                          <Check size={16} className="mt-0.5 shrink-0 text-[#24964C]" />
                          <span>{it.text}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p className="mt-6 flex items-start gap-2.5 rounded-lg bg-[#FBC110] text-[#231F20] px-4 py-3 text-sm max-w-2xl mx-auto">
              <TriangleAlert size={18} className="mt-0.5 shrink-0" />
              <span>
                Every cover pays <strong>up to your Solar Sum Insured</strong>, the most the cover pays for your
                system.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Coverage pillars */}
      <section id="coverage" className="py-16 md:py-20 bg-[#F2F7EC] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-2xl mb-10">
            <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#3F7A12] mb-3">
              <span className="h-0.5 w-10 bg-[#53BB6C]" /> Solar insurance coverage
            </p>
            <h2 className="text-2xl md:text-[26px] font-bold text-[#231F20] leading-tight">
              What the insurance plan protects against
            </h2>
            <p className="mt-3 text-[#231F20]/75">
              Choose the plan and all 14 covers come with it. Here they are in four groups you can scan in seconds.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 items-start">
            {coveragePillars.map((p) => {
              const Icon = pillarIcons[p.key] || Umbrella;
              const isOpen = !!open[p.key];
              return (
                <article
                  key={p.key}
                  id={`pl-${p.key}`}
                  className="rounded-2xl bg-white border border-[#06341C]/10 p-6 scroll-mt-28"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F7931D]/15 ring-2 ring-[#F7931D]">
                      <Icon size={24} className="text-[#06341C]" />
                    </span>
                    <span className="rounded-full bg-[#53BB6C]/25 px-3 py-1 text-xs font-bold text-[#06341C]">
                      {p.count}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[19px] font-semibold text-[#3F7A12]">{p.title}</h3>
                  <p className="mt-2 text-sm text-[#231F20]/80 leading-relaxed">{p.desc}</p>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`ls-${p.key}`}
                    onClick={() => toggle(p.key)}
                    className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#06341C] px-4 py-2 text-sm font-bold text-[#06341C] hover:bg-[#06341C] hover:text-white transition-colors"
                  >
                    <span>{isOpen ? "Hide covers" : "See what's covered"}</span>
                    <ChevronDown size={16} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  <ul id={`ls-${p.key}`} hidden={!isOpen} className="mt-4 space-y-3 border-t border-[#06341C]/10 pt-4">
                    {p.items.map((it) => (
                      <li key={it.title} className="flex gap-3">
                        <Check size={18} className="mt-0.5 shrink-0 text-[#24964C]" />
                        <div>
                          <b className="block text-sm text-[#231F20]">{it.title}</b>
                          <p className="text-sm text-[#231F20]/75 leading-relaxed">{it.text}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={toggleAll}
              className="inline-flex items-center gap-2 rounded-lg border border-[#06341C] bg-white px-5 py-3 text-sm font-bold text-[#06341C] hover:bg-[#06341C] hover:text-white transition-colors"
            >
              <Layers size={18} />
              <span>{anyClosed ? "Show all 14 covers" : "Hide all covers"}</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

const filters = [
  { key: "all", label: "All" },
  { key: "weather", label: "Weather" },
  { key: "theft", label: "Theft" },
  { key: "fire", label: "Fire & hazards" },
  { key: "accidents", label: "Accidents" },
];

const groupIcons: Record<string, React.ElementType> = {
  weather: Droplets,
  theft: KeyRound,
  fire: Flame,
  accidents: Zap,
};

export function WhatIfFilter() {
  const [active, setActive] = useState("all");
  const shown = whatIfScenarios.filter((s) => active === "all" || s.group === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter scenarios">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={active === f.key}
            onClick={() => setActive(f.key)}
            className={`rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
              active === f.key
                ? "bg-[#006B37] border-[#006B37] text-white"
                : "bg-white border-[#06341C]/25 text-[#06341C] hover:border-[#006B37]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((s) => {
          const Icon = groupIcons[s.group] || Sun;
          return (
            <article key={s.q} className="rounded-xl bg-white border border-[#06341C]/10 p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F7931D]/15 ring-2 ring-[#F7931D]">
                <Icon size={20} className="text-[#06341C]" />
              </span>
              <h3 className="mt-3 text-base font-semibold text-[#231F20] leading-snug">{s.q}</h3>
              <p className="mt-2 text-sm text-[#231F20]/80 leading-relaxed">
                <span className="font-bold text-[#006B37]">→</span> {s.a}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
