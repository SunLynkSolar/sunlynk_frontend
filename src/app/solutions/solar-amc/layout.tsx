import { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Solar AMC | Panel Cleaning Service in Lucknow | SunLynk Solar",
  description: "Solar AMC and panel cleaning in Lucknow for all brands. SunLynk Solar does electrical checks, fault repairs and earthing. Book a trial or a yearly plan.",
  alternates: { canonical: "/solutions/solar-amc/" },
  keywords: [
    "solar panel cleaning Lucknow",
    "solar maintenance services",
    "solar AMC Lucknow",
    "solar repair",
    "solar earthing check",
    "solar inverter inspection",
    "solar brand service Lucknow",
    "solar panel cleaning cost",
    "preventive maintenance solar panel",
    "SunLynkSure solar AMC",
    "solar panel cleaning Sitapur",
    "solar AMC Barabanki",
    "solar panel cleaning Mohanlalganj",
    "solar maintenance Bijnor Road Lucknow"
  ]
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", item: "/" },
          { name: "Solar Services & AMC", item: "/solutions/solar-amc/" }
        ]}
      />
      {children}
    </>
  );
}
