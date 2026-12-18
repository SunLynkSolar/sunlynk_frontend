"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, Phone, MapPin, Zap, Leaf, Clock, Home, Building2, Factory } from "lucide-react";

const network = [
  { value: 222, suffix: "", decimals: 0, label: "Active sites in Lucknow", icon: MapPin },
  { value: 4.1, suffix: " MW+", decimals: 1, label: "Total capacity we maintain", icon: Zap },
  { value: 5800, suffix: "+ tons", decimals: 0, label: "CO2 offset", icon: Leaf },
  { value: 24, suffix: " hrs", decimals: 0, label: "Technician visit scheduled within", icon: Clock },
];

const split = [
  { value: 122, label: "Homes", icon: Home },
  { value: 62, label: "Commercial sites", icon: Factory },
  { value: 38, label: "Housing societies", icon: Building2 },
];

const TOTAL = 222;

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, inView };
}

function CountUp({ to, decimals = 0, start }: { to: number; decimals?: number; start: boolean }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!start) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setV(to);
      return;
    }
    const dur = 1600;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, to]);
  return <>{v.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</>;
}

export default function SunLynkSureResults() {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#06341C] py-16 md:py-20 text-white">
      {/* soft animated glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#53BB6C]/20 blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#72B228]/15 blur-3xl animate-pulse [animation-delay:1.5s]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:22px_22px]" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <div className={`text-center max-w-3xl mx-auto mb-12 flex flex-col items-center gap-3 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#53BB6C]/40 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#72B228]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#72B228] opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#72B228]" />
            </span>
            Our Service Network
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">Solar Plants We Maintain Across Lucknow</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {network.map((n, i) => {
            const Icon = n.icon;
            return (
              <div
                key={n.label}
                style={{ transitionDelay: `${i * 120}ms` }}
                className={`group rounded-2xl border border-white/10 bg-white/5 p-5 md:p-6 text-center backdrop-blur-sm transition-all duration-700 hover:-translate-y-1 hover:border-[#53BB6C]/50 hover:bg-white/10 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              >
                <span className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#F7931D] text-white ring-4 ring-[#F7931D]/20 transition-transform duration-300 group-hover:scale-110">
                  <Icon size={20} />
                </span>
                <span className="block text-3xl md:text-4xl font-extrabold text-[#72B228] tabular-nums">
                  <CountUp to={n.value} decimals={n.decimals} start={inView} />
                  <span className="text-xl md:text-2xl">{n.suffix}</span>
                </span>
                <span className="block text-xs md:text-sm text-white/75 mt-1">{n.label}</span>
              </div>
            );
          })}
        </div>

        <div className={`mt-8 rounded-2xl border border-white/10 bg-white/5 p-5 md:p-6 transition-all duration-700 delay-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-white/10">
            {split.map((s, i) => (
              <div
                key={s.label}
                className={`h-full transition-[width] duration-[1400ms] ease-out ${["bg-[#72B228]", "bg-[#53BB6C]", "bg-[#F7931D]"][i]}`}
                style={{ width: inView ? `${(s.value / TOTAL) * 100}%` : "0%", transitionDelay: `${700 + i * 200}ms` }}
              />
            ))}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            {split.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="flex flex-col items-center gap-1">
                  <span className="flex items-center gap-1.5 text-white/80 text-xs md:text-sm">
                    <span className={`h-2.5 w-2.5 rounded-full ${["bg-[#72B228]", "bg-[#53BB6C]", "bg-[#F7931D]"][i]}`} />
                    <Icon size={14} /> {s.label}
                  </span>
                  <span className="text-xl md:text-2xl font-extrabold tabular-nums">
                    <CountUp to={s.value} start={inView} />
                  </span>
                </div>
              );
            })}
          </div>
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
