"use client";

import React, { useState } from "react";
import { ArrowRight, Check, BatteryCharging } from "lucide-react";

type Sector = {
  id: string;
  tab: string;
  title: string;
  lead: string;
  image: string;
  loads: string[];
  helps: string[];
  setup: string;
  cta: string;
};

const sectors: Sector[] = [
  {
    id: "factories",
    tab: "Factories",
    title: "Solar for Factories",
    lead: "Covers heavy daytime machinery loads and lowers your per unit power cost.",
    image: "/new_assets/commercial/factories_canopy.webp",
    loads: ["Machines and motors", "Air compressors", "Shop floor lighting", "Ventilation"],
    helps: [
      "Solar generates most during day shifts, when your machines draw the most power, so nearly every unit is used on site.",
      "Each solar unit replaces a unit you would otherwise buy at the commercial tariff.",
      "The plant is a business asset, so it can qualify for accelerated depreciation.",
    ],
    setup: "On grid for day shift units. Add hybrid backup for machines that cannot stop mid cycle.",
    cta: "Factory",
  },
  {
    id: "warehouses",
    tab: "Warehouses",
    title: "Solar for Warehouses",
    lead: "Large flat roofs mean big generation, with savings on cold storage too.",
    image: "/new_assets/commercial/warehouse_canopy.webp",
    loads: ["Lighting", "Cold rooms", "Forklift charging", "Loading dock equipment"],
    helps: [
      "Big, open roofs fit a larger system, so solar can cover a bigger share of the bill.",
      "Cold rooms run hardest in the afternoon heat, exactly when solar output peaks.",
      "Units you don't use go to the grid under net metering.",
    ],
    setup: "On grid for most sites. Hybrid if cold stock is at risk during power cuts.",
    cta: "Warehouse",
  },
  {
    id: "education",
    tab: "Educational Institutions",
    title: "Solar for Educational Institutions",
    lead: "Cuts daytime lighting and computer lab loads and supports a green campus.",
    image: "/new_assets/commercial/school_canopy.webp",
    loads: ["Classroom fans and lights", "Computer labs", "Office air conditioning", "Water pumps"],
    helps: [
      "Classes run from morning to afternoon, which matches solar hours almost exactly.",
      "During holidays, extra units go to the grid under net metering and are adjusted in your bill.",
      "A working solar plant on campus is a live lesson in clean energy for students.",
    ],
    setup: "On grid for most campuses. Hybrid for labs and server rooms that need backup.",
    cta: "Educational Institution",
  },
  {
    id: "hospitals",
    tab: "Hospitals",
    title: "Solar for Hospitals",
    lead: "Hybrid backup keeps critical care units, cooling and diagnostic machines running.",
    image: "/new_assets/commercial/hospital_canopy.webp",
    loads: ["ICU and OT equipment", "Diagnostic machines", "Air conditioning", "Lifts and lighting"],
    helps: [
      "Hospitals run day and night, and solar takes care of a large part of the daytime load.",
      "With hybrid, a battery carries critical loads through a power cut, so the diesel generator runs less.",
      "Lower power costs free up budget for patient care.",
    ],
    setup: "Hybrid with battery backup for critical care, with solar covering daytime loads.",
    cta: "Hospital",
  },
  {
    id: "hotels",
    tab: "Hotels",
    title: "Solar for Hotels",
    lead: "Brings down the cost of round the clock air conditioning, heating and laundry.",
    image: "/new_assets/commercial/hotels_canopy.webp",
    loads: ["Room air conditioning", "Water heating", "Laundry", "Kitchen and lifts"],
    helps: [
      "Air conditioning peaks on hot afternoons, when solar output is at its highest.",
      "Laundry and housekeeping can be scheduled for daylight hours to use more solar power.",
      "A visible solar plant is a green point that guests and corporate clients notice.",
    ],
    setup: "On grid to cut daytime costs. Hybrid to keep guest areas running through power cuts.",
    cta: "Hotel",
  },
  {
    id: "offices",
    tab: "Office Buildings",
    title: "Solar for Office Buildings",
    lead: "Offsets heavy air conditioning costs and helps you meet ESG goals.",
    image: "/new_assets/commercial/offices_canopy.webp",
    loads: ["Air conditioning", "Computers and servers", "Lighting", "Lifts"],
    helps: [
      "Office hours line up with solar hours, so most solar power is used inside the building.",
      "Air conditioning, usually the biggest office load, drops off the grid bill first.",
      "Clean energy numbers help with ESG reporting for clients and investors.",
    ],
    setup: "On grid for the building. Hybrid for server rooms and essential systems.",
    cta: "Office Building",
  },
  {
    id: "retail",
    tab: "Retail Establishments",
    title: "Solar for Retail Establishments",
    lead: "Cuts daytime lighting, lift and air conditioning costs for showrooms and stores.",
    image: "/new_assets/commercial/retail_canopy.webp",
    loads: ["Display lighting", "Air conditioning", "Refrigerated counters", "Lifts and escalators"],
    helps: [
      "Shops are open and fully lit during the day, when solar is generating.",
      "Lower power costs protect margins without cutting customer comfort.",
      "With hybrid, billing counters and fridges stay on during a power cut.",
    ],
    setup: "On grid for showrooms. Hybrid where fridges and billing counters need backup.",
    cta: "Retail Establishment",
  },
  {
    id: "industrial",
    tab: "Industrial Facilities",
    title: "Solar for Industrial Facilities",
    lead: "High loads, large rooftops and accelerated depreciation make the numbers work best.",
    image: "/new_assets/commercial/industry_canopy.webp",
    loads: ["Process machinery", "Pumps and motors", "Furnaces and HVAC", "Plant lighting"],
    helps: [
      "Large rooftops make room for systems of hundreds of kW, where savings add up fastest.",
      "Hybrid peak load shaving can trim the demand charges on your bill.",
      "Bigger investments bring a bigger accelerated depreciation benefit in Year 1*.",
    ],
    setup: "On grid at scale, with hybrid for peak shaving and critical process loads.",
    cta: "Industrial Facility",
  },
];

export default function CommercialSectors() {
  const [active, setActive] = useState(sectors[0].id);
  const s = sectors.find((x) => x.id === active) ?? sectors[0];

  return (
    <section id="sectors" className="py-20 bg-[#06341C]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 flex flex-col items-center gap-3">
          <span className="text-sm uppercase tracking-wider font-bold text-[#53BB6C]">Suitability Profile</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">Sectors and Adaptability</h2>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
            Every business uses power differently. Pick your sector to see where your power goes, how solar helps and which setup fits.
          </p>
        </div>

        <div role="tablist" aria-label="Choose your sector" className="flex flex-wrap justify-center gap-2 mb-6">
          {sectors.map((x) => (
            <button
              key={x.id}
              role="tab"
              type="button"
              aria-selected={x.id === active}
              aria-controls={`sx-${x.id}`}
              onClick={() => setActive(x.id)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                x.id === active
                  ? "bg-[#006B37] border-[#53BB6C] text-white"
                  : "bg-white/5 border-white/20 text-white hover:bg-white/10"
              }`}
            >
              {x.tab}
            </button>
          ))}
        </div>

        <div id={`sx-${s.id}`} role="tabpanel" className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 bg-white rounded-2xl overflow-hidden shadow-2xl">
          <div className="relative min-h-[260px] md:min-h-full">
            <img src={s.image} alt={`Rooftop solar for ${s.tab.toLowerCase()} in Lucknow`} className="absolute inset-0 w-full h-full object-cover" />
            <span className="absolute left-4 bottom-4 rounded-md bg-[#06341C]/90 text-white text-xs font-bold px-3 py-1.5">{s.tab}</span>
          </div>
          <div className="p-6 sm:p-8 flex flex-col gap-4 text-left">
            <h3 className="text-2xl font-extrabold text-[#231F20]">{s.title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed -mt-2">{s.lead}</p>

            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#3F7A12] mb-2">Where your power goes</h4>
              <div className="flex flex-wrap gap-2">
                {s.loads.map((l) => (
                  <span key={l} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">{l}</span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#3F7A12] mb-2">How solar helps</h4>
              <ul className="flex flex-col gap-2">
                {s.helps.map((h) => (
                  <li key={h} className="flex gap-2 text-sm text-slate-600 leading-relaxed">
                    <Check size={15} className="text-[#53BB6C] shrink-0 mt-1" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="flex gap-2 rounded-lg border border-[#53BB6C]/40 bg-[#F2F7EC] px-3 py-2.5 text-sm text-[#231F20]">
              <BatteryCharging size={16} className="text-[#006B37] shrink-0 mt-0.5" />
              <span><strong className="block text-slate-900">Best setup</strong>{s.setup}</span>
            </p>

            <a href="#lead" className="self-start inline-flex items-center gap-2 rounded-lg bg-[#006B37] px-5 py-2.5 text-sm font-bold text-white hover:opacity-90 transition-opacity">
              Get a Feasibility Study for Your {s.cta} <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
