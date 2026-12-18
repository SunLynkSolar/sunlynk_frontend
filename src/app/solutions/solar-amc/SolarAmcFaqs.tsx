import { ChevronDown } from "lucide-react";
import FAQSchema from "@/components/FAQSchema";

const items = [
  {
    question: "What is a solar AMC and what does it include?",
    answer: "A solar AMC (annual maintenance contract) keeps your rooftop system clean, checked and repaired after installation. A good one clearly lists the cleaning visits, technical checks, repairs and how quickly someone comes when there is a problem.",
  },
  {
    question: "Do you service solar panels installed by other companies in Lucknow?",
    answer: "Yes. We maintain panels and inverters from every major brand, including Tata Power Solar, Waaree, Adani, Vikram, Loom, Luminous, Growatt and Sungrow, whoever installed them.",
  },
  {
    question: "How is the solar panel cleaning and AMC cost decided?",
    answer: "It depends on your system size and how many visits you need in a year. You can book a one time cleaning visit or choose a yearly AMC plan, and our team shares the exact quote for your system.",
  },
  {
    question: "How often should solar panels be cleaned in Lucknow?",
    answer: "It depends on the dust around your roof. Our plans range from 4 to 12 visits a year, and homes near main roads or construction sites usually need cleaning more often.",
  },
  {
    question: "Is it safe to clean solar panels with water?",
    answer: "Yes, when it's done properly. We wash with pure water and soft brushes so the glass doesn't get scratched or marked by hard water.",
  },
  {
    question: "What is the 18-point solar maintenance check?",
    answer: "It's a tool-based inspection of the panels, inverter, cables, structure and earthing during AMC visits. On the DC side alone it covers voltage, current, MC4 connectors, the junction box, surge protection, polarity and visible panel damage, using a multimeter, clamp meter and a close visual inspection.",
  },
  {
    question: "Will I get proof of the work after each visit?",
    answer: "Yes. You get before and after photos on WhatsApp after every cleaning visit, so you can see the work done.",
  },
  {
    question: "Do SunLynk Solar customers pay extra for LynkCare?",
    answer: "No. LynkCare comes with every system SunLynk Solar installs, for the first five years, with no visit charges for the cleaning, checks and repairs it covers. Under LynkRepair, spare parts and labour are also free for five years.",
  },
  {
    question: "Is a 5-year free AMC compulsory under PM Surya Ghar?",
    answer: "Yes. The registered vendor must provide free repair and maintenance for at least five years after installation. The rule doesn't define how often visits happen, so check what your agreement actually says.",
  },
  {
    question: "What does a solar AMC not cover?",
    answer: "Damage from storms, hail, fire or theft is an insurance matter, not maintenance. Billing questions go to your electricity supplier.",
  },
  {
    question: "What happens after LynkCare's five years end?",
    answer: "You can move to any of our solar AMC plans, from Essential with 4 visits a year to Complete with 12.",
  },
  {
    question: "Do you offer solar AMC for systems above 10 kW?",
    answer: "Yes. Commercial plants, factories and housing societies get a custom AMC quote based on system size and the number of visits needed.",
  },
];

export default function SolarAmcFaqs() {
  return (
    <section aria-labelledby="amc-faq-title" className="bg-white px-4 py-16 sm:px-6">
      <FAQSchema items={items} />
      <div className="mx-auto max-w-3xl">
        <h2 id="amc-faq-title" className="mb-8 text-center text-3xl font-extrabold text-slate-900 md:text-4xl">
          Solar AMC and Panel Cleaning FAQs
        </h2>
        <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200">
          {items.map(({ question, answer }) => (
            <details key={question} className="group bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-bold text-slate-900 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-700 [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown aria-hidden="true" size={18} className="shrink-0 text-emerald-700 group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
