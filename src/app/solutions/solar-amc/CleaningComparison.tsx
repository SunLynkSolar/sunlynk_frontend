"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";

export default function CleaningComparison() {
  const [cleaned, setCleaned] = useState(50);

  return (
    <section aria-labelledby="cleaning-comparison-title" className="bg-slate-50 px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-4xl text-center">
        <h2 id="cleaning-comparison-title" className="text-3xl font-extrabold text-slate-900 md:text-4xl">
          Solar Panel Cleaning Before &amp; After Results in Lucknow
        </h2>
        <p id="cleaning-comparison-help" className="mt-3 text-sm text-slate-600">
          Drag the handle to reveal the clean panels. You can also use the arrow keys.
        </p>
        <figure className="mt-7">
          <div className="relative isolate aspect-[3/2] overflow-hidden rounded-2xl bg-slate-900 shadow-lg focus-within:ring-2 focus-within:ring-emerald-700 focus-within:ring-offset-4 sm:aspect-video">
            <Image src="/new_assets/solar-amc/panels-before.webp" alt="" fill className="object-cover" />
            <Image
              src="/new_assets/solar-amc/panels-after.webp"
              alt=""
              fill
              className="object-cover"
              style={{ clipPath: `inset(0 ${100 - cleaned}% 0 0)` }}
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-3 top-3 flex justify-between text-xs font-bold text-white sm:inset-x-5 sm:top-5">
              <span className="rounded-full bg-slate-950/80 px-3 py-1.5">After · Clean</span>
              <span className="rounded-full bg-slate-950/80 px-3 py-1.5">Before · Dusty</span>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow" style={{ left: `${cleaned}%` }}>
              <div className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-emerald-800 shadow-lg">
                <ChevronsLeftRight size={22} />
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={cleaned}
              onChange={(event) => setCleaned(event.currentTarget.valueAsNumber)}
              aria-label="Reveal cleaned solar panels"
              aria-describedby="cleaning-comparison-help"
              aria-valuetext={`${cleaned}% of the clean image revealed`}
              className="absolute inset-0 m-0 size-full cursor-ew-resize appearance-none opacity-0 [&::-moz-range-thumb]:w-0 [&::-webkit-slider-thumb]:w-0 [&::-webkit-slider-thumb]:appearance-none"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
