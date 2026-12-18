"use client";

import { useState } from "react";
import { TrendingDown, IndianRupee, Zap } from "lucide-react";

/* Figures from the SunLynkSure maintenance catalogue.
   Scenario: 1,530 units per kW per year when maintained, 22% soiling and
   operational loss when neglected, electricity valued at ₹8 per unit. */
const rows = [
  { kw: 3, maintained: 4590, neglected: 3580, lost: 1010, annual: 8080, five: 40400 },
  { kw: 5, maintained: 7650, neglected: 5967, lost: 1683, annual: 13464, five: 67320 },
  { kw: 6, maintained: 9180, neglected: 7160, lost: 2020, annual: 16160, five: 80800 },
  { kw: 8, maintained: 12240, neglected: 9547, lost: 2693, annual: 21544, five: 107720 },
];

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
const num = (n: number) => n.toLocaleString("en-IN");

export default function GenerationLoss() {
  const [sel, setSel] = useState(1);
  const r = rows[sel];
  const max = rows[rows.length - 1].maintained;

  return (
    <section id="generation-loss" className="py-16 md:py-20 bg-[#F2F7EC] border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#3F7A12]">Maintained vs Unmaintained</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-[#231F20]">What a Dirty Solar Plant Costs You</h2>
          <p className="mt-2 text-sm text-gray-600">
            Pick your system size to see how much generation and money you can lose in a year when the plant is not cleaned and checked.
          </p>
        </div>

        <div role="tablist" aria-label="Choose your system size" className="flex justify-center gap-2 mb-8">
          {rows.map((x, i) => (
            <button
              key={x.kw}
              role="tab"
              type="button"
              aria-selected={i === sel}
              onClick={() => setSel(i)}
              className={`rounded-lg px-5 py-2 text-sm font-bold border transition-colors cursor-pointer ${
                i === sel ? "bg-[#006B37] border-[#006B37] text-white" : "bg-white border-gray-200 text-[#06341C] hover:border-[#53BB6C]"
              }`}
            >
              {x.kw} kW
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch">
          {/* Bars */}
          <div className="lg:col-span-3 rounded-2xl bg-white border border-gray-200 p-6">
            <h3 className="text-sm font-bold text-[#06341C] mb-5">Yearly generation for a {r.kw} kW plant</h3>
            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-semibold text-[#231F20]">With regular AMC</span>
                  <span className="font-bold text-[#006B37]">{num(r.maintained)} units</span>
                </div>
                <div className="h-4 rounded-full bg-gray-100 overflow-hidden">
                  <div className="h-full rounded-full bg-[#006B37] transition-[width] duration-700" style={{ width: `${(r.maintained / max) * 100}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-semibold text-[#231F20]">Without maintenance</span>
                  <span className="font-bold text-[#231F20]">{num(r.neglected)} units</span>
                </div>
                <div className="h-4 rounded-full bg-gray-100 overflow-hidden">
                  <div className="h-full rounded-full bg-[#72B228]/60 transition-[width] duration-700" style={{ width: `${(r.neglected / max) * 100}%` }} />
                </div>
              </div>
            </div>
            <p className="mt-5 text-sm text-gray-600">
              That is <strong className="text-[#231F20]">{num(r.lost)} units lost every year</strong>, about 22% of what your plant can make.
            </p>
          </div>

          {/* Money */}
          <div className="lg:col-span-2 grid grid-cols-1 gap-4">
            <div className="rounded-2xl bg-[#06341C] text-white p-6 flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F7931D]"><TrendingDown size={22} /></span>
              <div>
                <span className="block text-xs text-white/75">Lost in one year</span>
                <span className="block text-3xl font-extrabold text-[#72B228]">{inr(r.annual)}</span>
              </div>
            </div>
            <div className="rounded-2xl bg-[#06341C] text-white p-6 flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F7931D]"><IndianRupee size={22} /></span>
              <div>
                <span className="block text-xs text-white/75">Lost in five years</span>
                <span className="block text-3xl font-extrabold text-[#72B228]">{inr(r.five)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full table */}
        <div className="mt-10 overflow-x-auto rounded-2xl border border-gray-200 bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-[#06341C] text-white">
              <tr>
                <th className="px-4 py-3 font-bold">Plant size</th>
                <th className="px-4 py-3 font-bold">Maintained (units/year)</th>
                <th className="px-4 py-3 font-bold">Neglected (units/year)</th>
                <th className="px-4 py-3 font-bold">Units lost/year</th>
                <th className="px-4 py-3 font-bold">Loss per year</th>
                <th className="px-4 py-3 font-bold">Loss in 5 years</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((x, i) => (
                <tr key={x.kw} className={`${i % 2 ? "bg-[#F2F7EC]" : "bg-white"} ${i === sel ? "outline outline-2 -outline-offset-2 outline-[#53BB6C]" : ""}`}>
                  <td className="px-4 py-3 font-bold text-[#06341C]"><Zap size={13} className="inline mr-1 text-[#F7931D]" />{x.kw} kW</td>
                  <td className="px-4 py-3">{num(x.maintained)}</td>
                  <td className="px-4 py-3">{num(x.neglected)}</td>
                  <td className="px-4 py-3">{num(x.lost)}</td>
                  <td className="px-4 py-3 font-semibold">{inr(x.annual)}</td>
                  <td className="px-4 py-3 font-bold text-[#006B37]">{inr(x.five)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-gray-500 text-center max-w-3xl mx-auto">
          These are example calculations, not guaranteed savings. They assume a 22% soiling and operational loss and electricity valued at ₹8 per unit. Actual generation and savings depend on your site, weather, tariff and how often the plant is cleaned.
        </p>
      </div>
    </section>
  );
}
