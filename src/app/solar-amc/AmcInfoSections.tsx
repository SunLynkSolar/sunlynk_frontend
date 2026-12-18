import { MapPin } from "lucide-react";

/* To change a picture, replace the file with the same name in
   public/new_assets/solar-amc/setups/ or public/new_assets/solar-amc/risks/ */

const setups = [
  { title: "On Grid Solar Plants", text: "Net metering review, string output checks and dust removal.", img: "/new_assets/solar-amc/setups/on-grid.webp" },
  { title: "Off Grid Solar Plants", text: "Battery health, terminals and charge controller checks.", img: "/new_assets/solar-amc/setups/off-grid.webp" },
  { title: "Hybrid Solar Plants", text: "Grid and backup transfer, battery checks and panel cleaning.", img: "/new_assets/solar-amc/setups/hybrid.webp" },
  { title: "Commercial and Industrial", text: "Scheduled visits for factories, warehouses and institutions.", img: "/new_assets/solar-amc/setups/commercial-industrial.webp" },
  { title: "Ground Mounted and Carport", text: "Panel, structure, inverter and electrical system checks.", img: "/new_assets/solar-amc/setups/ground-mounted-carport.webp" },
  { title: "Institutional Buildings", text: "Maintenance scheduling for schools, offices, hotels and hospitals.", img: "/new_assets/solar-amc/setups/institutional.webp" },
];

const risks = [
  { title: "Physical damage", img: "/new_assets/solar-amc/risks/physical-damage.webp" },
  { title: "Heavy soiling", img: "/new_assets/solar-amc/risks/heavy-soiling.webp" },
  { title: "Environmental shading", img: "/new_assets/solar-amc/risks/environmental-shading.webp" },
  { title: "Loose connectors", img: "/new_assets/solar-amc/risks/loose-connectors.webp" },
  { title: "Hotspots and cell faults", img: "/new_assets/solar-amc/risks/hotspots-cell-faults.webp" },
  { title: "Inverter failures", img: "/new_assets/solar-amc/risks/inverter-failures.webp" },
];

const consequences = [
  { risk: "Dust and dirt", effect: "Lower light reaching the cells and lower generation" },
  { risk: "Birds and animals", effect: "Damaged cable insulation and nesting under panels" },
  { risk: "Water getting in", effect: "Corroded connectors and earth faults" },
  { risk: "Loose mounting", effect: "Vibration and higher risk in strong winds" },
  { risk: "Hotspots", effect: "Local overheating and possible panel damage" },
];

const areas = ["Lucknow and up to 10 km around", "Sitapur", "Barabanki", "Mohanlalganj", "Bijnor Road"];

export function ServiceArea() {
  return (
    <section id="service-area" className="py-12 bg-white border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-4 md:px-8 text-center">
        <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#3F7A12]">Service Area</span>
        <h2 className="mt-2 text-2xl md:text-3xl font-extrabold text-[#231F20]">Where We Provide Solar AMC</h2>
        <ul className="mt-6 flex flex-wrap justify-center gap-3">
          {areas.map((a) => (
            <li key={a} className="inline-flex items-center gap-2 rounded-full border border-[#53BB6C]/40 bg-[#F2F7EC] px-4 py-2 text-sm font-semibold text-[#06341C]">
              <MapPin size={15} className="text-[#F7931D]" /> {a}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function SolarSetups() {
  return (
    <section className="py-16 md:py-20 bg-[#F2F7EC] border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#3F7A12]">Residential and Commercial</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-[#231F20]">Services for Every Solar Setup</h2>
          <p className="mt-2 text-sm text-gray-600">Cleaning, preventive checks and maintenance for rooftop, carport and ground mounted solar plants.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {setups.map((s) => (
            <article key={s.title} className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-lg transition-shadow">
              <div className="aspect-[16/9] overflow-hidden bg-gray-100">
                <img src={s.img} alt={`${s.title} maintenance by SunLynkSure`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#06341C]">{s.title}</h3>
                <p className="mt-1 text-sm text-gray-600">{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function NeglectRisks() {
  return (
    <section className="py-16 md:py-20 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#3F7A12]">Why Maintenance Matters</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-[#231F20]">How Neglect Affects Your Solar Plant</h2>
          <p className="mt-2 text-sm text-gray-600">Dust, birds, shading and unnoticed electrical wear can reduce generation and damage costly equipment.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {risks.map((r) => (
            <figure key={r.title} className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <div className="aspect-[16/7] overflow-hidden bg-gray-100">
                <img src={r.img} alt={`Solar plant risk: ${r.title.toLowerCase()}`} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <figcaption className="px-4 py-3 text-sm font-bold text-[#06341C]">{r.title}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 overflow-hidden rounded-2xl border border-gray-200 max-w-4xl mx-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#06341C] text-white">
              <tr>
                <th className="px-5 py-3 font-bold">Risk</th>
                <th className="px-5 py-3 font-bold">What it can lead to</th>
              </tr>
            </thead>
            <tbody>
              {consequences.map((c, i) => (
                <tr key={c.risk} className={i % 2 ? "bg-[#F2F7EC]" : "bg-white"}>
                  <td className="px-5 py-3 font-bold text-[#06341C]">{c.risk}</td>
                  <td className="px-5 py-3 text-gray-700">{c.effect}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
