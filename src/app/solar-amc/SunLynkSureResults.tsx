import { MessageCircle, Phone } from "lucide-react";

const stats = [
  { big: "25 to 30%", small: "Generation boost after a deep wash" },
  { big: "100%", small: "Pure water wash, no harsh chemicals" },
  { big: "18 Point", small: "Safety and performance check" },
  { big: "Zero Scratch", small: "Soft microfiber cleaning" },
];

const cases = [
  {
    area: "Gomti Nagar, Lucknow",
    job: "Residential solar panel deep wash",
    result: "+28%",
    label: "Generation recovery",
    note: "A dust layer was cutting light absorption by more than 25%. A scratch free microfiber wash brought the output back.",
  },
  {
    area: "Indira Nagar, Lucknow",
    job: "Rooftop solar array maintenance",
    result: "+24%",
    label: "Generation boost",
    note: "Bird droppings and grime were removed from every panel, and the system was checked end to end.",
  },
];

const network = [
  { big: "222", small: "Active sites in Lucknow" },
  { big: "4.1 MW+", small: "Total capacity looked after" },
  { big: "5,800+ tons", small: "CO2 offset" },
  { big: "24 hours", small: "Technician visit scheduled within" },
];

export default function SunLynkSureResults() {
  return (
    <section className="py-16 md:py-24 bg-[#F2F7EC] border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 flex flex-col items-center gap-3">
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#3F7A12]">SunLynkSure Results</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#231F20] leading-tight">
            Clean Panels, Measurably More Power
          </h2>
          <p className="text-sm text-gray-600">
            Every SunLynkSure visit is done by SunLynk Solar&apos;s own trained technicians, with photo updates on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((s) => (
            <div key={s.big} className="bg-white rounded-xl border border-[#53BB6C]/30 p-5 text-center">
              <span className="block text-2xl font-extrabold text-[#006B37]">{s.big}</span>
              <span className="block text-xs text-gray-600 mt-1">{s.small}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {cases.map((c) => (
            <div key={c.area} className="bg-white rounded-xl border border-gray-200 p-6 flex gap-5 items-start">
              <div className="shrink-0 w-24 h-24 rounded-xl bg-[#006B37] text-white flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-extrabold">{c.result}</span>
                <span className="text-[10px] leading-tight px-1">{c.label}</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#231F20]">{c.area}</h3>
                <p className="text-xs font-semibold text-[#3F7A12] mb-2">{c.job}</p>
                <p className="text-sm text-gray-600 leading-relaxed">{c.note}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-[#06341C] text-white p-6 md:p-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {network.map((n) => (
              <div key={n.small}>
                <span className="block text-2xl md:text-3xl font-extrabold text-[#72B228]">{n.big}</span>
                <span className="block text-xs text-white/80 mt-1">{n.small}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-white/70 mt-5">
            122 homes, 62 commercial sites and 38 housing societies across Lucknow.
          </p>
        </div>
      </div>
    </section>
  );
}

export function SunLynkSureContact({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <a
        href="https://wa.me/918573003002?text=Hi%2C%20I%27d%20like%20to%20book%20a%20SunLynkSure%20solar%20cleaning%20visit."
        target="_blank"
        rel="noopener"
        className="inline-flex items-center gap-2 bg-[#006B37] hover:opacity-90 text-white text-sm font-bold px-5 py-3 rounded-lg"
      >
        <MessageCircle size={16} /> WhatsApp 85730 03002
      </a>
      <a
        href="tel:+918573003002"
        className={`inline-flex items-center gap-2 text-sm font-bold px-5 py-3 rounded-lg border ${dark ? "border-white/30 text-white hover:bg-white/10" : "border-[#06341C] text-[#06341C] bg-white hover:bg-[#F2F7EC]"}`}
      >
        <Phone size={16} /> Call 85730 03002
      </a>
    </div>
  );
}
